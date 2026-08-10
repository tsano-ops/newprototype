// Family Tree: genogram line standard + recenter-on-anchor criteria.
'use strict';
const { openPage } = require('./harness');

module.exports = async function (browser) {
    const fails = [];
    const { page, errors, context } = await openPage(browser, 'family-tree.html', 1600);
    try {
        // ── Data sanity ──
        const d = await page.evaluate(() => {
            const sj = (window.peopleStore || []).find(p => p.id === 'sj');
            const moms = (sj.relationships || []).filter(r => {
                const o = (window.peopleStore || []).find(x => x.id === r.toId);
                return o && ((r.specificRole || o.roleLayer2 || o.role) === 'Biological Mother');
            }).length;
            return { dob: sj && sj.dob, name: sj && sj.name, moms, body: document.body.innerText.slice(0, 4000) };
        });
        if (d.dob !== '1980-07-22') fails.push('sj.dob=' + d.dob);
        if (d.moms > 1) fails.push(d.moms + ' biological mothers');
        if (/Age 0\b/.test(d.body)) fails.push('an "Age 0" renders on the tree');
        // ── Lines ──
        const L = await page.evaluate(() => {
            const paints = [...document.querySelectorAll('#ftreeLines [data-link-role="paint"]')];
            return {
                total: paints.length,
                formerDashed: paints.filter(p => p.getAttribute('data-link-type') === 'former-spouse' && p.getAttribute('stroke-dasharray')).length,
                slashes: paints.filter(p => p.getAttribute('data-link-type') === 'status-mark').length,
                stepDash: paints.filter(p => p.getAttribute('stroke-dasharray') === '12 5').length,
                // Amber at rest is forbidden EXCEPT the needsClarification
                // layer — the one meaningful use of color on the canvas.
                amber: paints.filter(p => !p.classList.contains('ftree-link-hot')
                    && p.getAttribute('data-needs-clarification') !== '1'
                    && /FFD27A|255, 210, 122/i.test(p.getAttribute('stroke') || '')).length,
                ncAmberOk: paints.filter(p => p.getAttribute('data-needs-clarification') === '1')
                    .every(p => /FFD27A/i.test(p.getAttribute('stroke') || '') && p.getAttribute('stroke-dasharray'))
            };
        });
        if (!L.total) fails.push('no tree lines rendered');
        if (L.formerDashed) fails.push('former-spouse line still dashed');
        if (L.slashes < 2) fails.push('divorce slashes missing (got ' + L.slashes + ')');
        if (L.stepDash) fails.push('step long-dash line still present');
        if (L.amber) fails.push(L.amber + ' resting amber lines (non-NC)');
        if (L.ncAmberOk === false) fails.push('needsClarification lines not amber+dashed');
        // ── Legend ──
        const G = await page.evaluate(() => {
            const lg = document.getElementById('ftreeLegend');
            const pc = lg.querySelector('.ftree-legend-group');
            const hover = k => {
                const row = lg.querySelector('[data-legend="' + k + '"]');
                row.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
                const hot = [...document.querySelectorAll('#ftreeLines path.ftree-link-hot')];
                const kinds = [...new Set(hot.map(p => p.getAttribute('data-kind')))];
                row.dispatchEvent(new MouseEvent('mouseout', { bubbles: true }));
                return kinds;
            };
            return {
                pos: getComputedStyle(lg).position,
                close: !!lg.querySelector('.ftree-legend-close'),
                stepInPC: /\bStep\b/.test(pc.textContent),
                note: /no descent line/.test(lg.textContent),
                adoptedKinds: hover('adopted'), bioKinds: hover('bio')
            };
        });
        if (G.pos !== 'fixed') fails.push('legend not viewport-fixed');
        if (!G.close) fails.push('legend has no close button');
        if (G.stepInPC) fails.push('"Step" still in Parent & child group');
        if (!G.note) fails.push('step/in-law note missing');
        if (G.adoptedKinds.some(k => k !== 'descent-adopted')) fails.push('Adopted hover lights ' + G.adoptedKinds);
        if (G.bioKinds.some(k => k !== 'descent-bio')) fails.push('Bio hover lights ' + G.bioKinds);
        // ── Nested-anchor header bar: row survives, tabs hide, filter state persists ──
        await page.evaluate(() => document.getElementById('ftreeCanvas').classList.add('hide-pets'));
        await page.evaluate(() => paTreeFocusPerson('jj'));
        await page.waitForTimeout(900);
        const H = await page.evaluate(() => {
            const vis = el => !!el && getComputedStyle(el).display !== 'none' && el.offsetParent !== null;
            const row = document.querySelector('.pd-tabs-row');
            const bc = document.getElementById('ftreeBreadcrumb');
            return {
                rowVisible: vis(row),
                // Design change 2026-08-10: the row lupa is GONE — in-tree
                // search lives in the Filter & view panel; the header lupa
                // is the global search. The hidden node must stay in DOM
                // for the shared typeahead wiring.
                findHidden: !vis(document.getElementById('ftreeFindPerson')),
                findInDom: !!document.getElementById('ftreeFindPerson'),
                menuVisible: vis(document.querySelector('.pd-tabs-menu-wrap')),
                tabsHidden: !vis(document.querySelector('.profile-tabs')),
                bcInRow: !!(bc && row && row.contains(bc)),
                filterKept: document.getElementById('ftreeCanvas').classList.contains('hide-pets')
            };
        });
        if (!H.rowVisible) fails.push('nested: .pd-tabs-row hidden');
        if (!H.findHidden) fails.push('row lupa visible — must live in Filter & view panel only');
        if (!H.findInDom) fails.push('#ftreeFindPerson removed from DOM (panel wiring depends on it)');
        if (!H.menuVisible) fails.push('nested: ⋯ menu hidden');
        if (!H.tabsHidden) fails.push('nested: .profile-tabs still visible');
        if (!H.bcInRow) fails.push('nested: breadcrumb not inline in tabs row');
        if (!H.filterKept) fails.push('nested: filter class lost after mount');
        await page.evaluate(() => { paTreeFocusPerson('sj'); document.getElementById('ftreeCanvas').classList.remove('hide-pets'); });
        await page.waitForTimeout(900);
        // ── Recenter: anchors sj, jj, em, li ──
        for (const id of ['sj', 'jj', 'em', 'li']) {
            await page.evaluate(pid => window.paTreeFocusPerson && paTreeFocusPerson(pid), id);
            await page.waitForTimeout(900);
            const R = await page.evaluate(pid => {
                const cards = [...document.querySelectorAll('#ftreeMount .ftree-card')].map(c => c.getBoundingClientRect());
                const anchor = document.querySelector('#ftreeMount .ftree-card[data-person="' + pid + '"]');
                const canvas = document.getElementById('ftreeCanvas');
                const wrap = canvas.parentElement.getBoundingClientRect();
                const ar = anchor ? anchor.getBoundingClientRect() : null;
                const lo = Math.min(...cards.map(r => r.left)), hi = Math.max(...cards.map(r => r.right));
                return {
                    offLeft: cards.filter(r => r.left < 0).length,
                    offRight: cards.filter(r => r.right > innerWidth).length,
                    treeFits: (hi - lo) <= innerWidth - 40,
                    delta: ar ? Math.abs((ar.left + ar.width / 2) - (wrap.left + wrap.width / 2)) : null,
                    edgeBound: lo <= 25 || hi >= innerWidth - 25   // clamp engaged — centering was impossible without clipping/shrinking
                };
            }, id);
            // Policy 2026-08-10: a WIDER-than-window tree keeps the anchor
            // centered and overflows BOTH edges into scroll — off-edge cards
            // are by design there. Clipping is a failure only when the tree
            // FITS and the clamp should have pulled everything into view.
            if (R.treeFits && R.offLeft) fails.push('anchor ' + id + ': ' + R.offLeft + ' cards clipped left though tree fits');
            if (R.delta === null) fails.push('anchor ' + id + ': anchor card not found');
            // Fits → edge-positioned anchor may sit off-center (2026-08-06 rule).
            // Doesn't fit → anchor MUST be centered (no clamps engage).
            else if (R.treeFits ? (R.delta >= 40 && !R.edgeBound) : (R.delta >= 40)) {
                fails.push('anchor ' + id + ': off-center by ' + Math.round(R.delta) + 'px' + (R.treeFits ? ' with no edge clamp' : ' on an overflowing tree'));
            }
        }
    } catch (e) { fails.push('exception: ' + e.message); }
    errors.forEach(e => fails.push(e));
    await context.close();
    return fails;
};
