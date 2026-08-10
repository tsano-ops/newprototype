// Zero pageerrors on the core pages + F&R card structural checks.
'use strict';
const { openPage } = require('./harness');

const PAGES = ['profile.html', 'family.html', 'family-tree.html',
               'family-timeline.html', 'record-family.html', 'record.html'];

module.exports = async function (browser) {
    const fails = [];
    for (const p of PAGES) {
        const { errors, context } = await openPage(browser, p, 1300);
        errors.filter(e => e.startsWith('[pageerror]')).forEach(e => fails.push(p + ' ' + e));
        await context.close();
    }
    // ── F&R card on profile.html ──
    const { page, context } = await openPage(browser, 'profile.html', 1500);
    try {
        await page.click('#fr-card .accordion-header');
        await page.waitForTimeout(500);
        // The taxonomy groups live INSIDE the Immediate/Extended accordions —
        // expand both before reading (collapsed card shows only stats + docs).
        await page.evaluate(() => {
            [...document.querySelectorAll('#fr-card *')].filter(e =>
                /^(Immediate Family|Extended Family)$/.test(e.textContent.trim()) && e.children.length === 0
            ).forEach(e => (e.closest('[onclick]') || e).click());
        });
        await page.waitForTimeout(600);
        const R = await page.evaluate(() => {
            const txt = (document.getElementById('fr-card') || {}).innerText || '';
            const groups = [
                [/Partner \/ Spouse|Spouse \/ Partner/, 'Partner / Spouse'],
                [/Children/, 'Children'], [/Parents/, 'Parents'], [/Siblings/, 'Siblings'],
                [/Pets/, 'Pets'], [/Former (Spouse \/ )?Partners?/, 'Former Partners'],
                [/Grandparents/, 'Grandparents']
            ].filter(([re]) => !re.test(txt)).map(([, label]) => label);
            const menu = [...document.querySelectorAll('#fr-card .fr-dropdown-item, #fr-card .entry-menu-item')]
                .map(i => i.textContent.trim());
            const ids = ['fr-marital-status', 'fr-num-children', 'fr-num-minors'].map(id => {
                const el = document.getElementById(id);
                return { id, ok: !!el, val: el ? el.textContent.trim() : null };
            });
            const fmt = typeof window.paFormatDate === 'function' ? window.paFormatDate('1978-07-04') : 'NO-FN';
            const badDob = [...document.querySelectorAll('.fr-card-dob')]
                .map(e => e.textContent.trim()).filter(t => t && !/^[A-Z][a-z]{2} \d{2}, \d{4}/.test(t));
            return { groups, menu: menu.slice(0, 12), ids, fmt, badDob };
        });
        R.groups.forEach(g => fails.push('F&R group missing: ' + g));
        R.ids.forEach(i => { if (!i.ok) fails.push('#' + i.id + ' missing'); });
        if (R.fmt !== 'Jul 04, 1978') fails.push("paFormatDate('1978-07-04') = " + R.fmt);
        R.badDob.forEach(t => fails.push('bad .fr-card-dob format: "' + t + '"'));
        // Year dropdowns reach current year + 5
        const yr = await page.evaluate(() => {
            const want = new Date().getFullYear() + 5;
            const wraps = [...document.querySelectorAll('[data-options]')];
            let maxSeen = 0;
            wraps.forEach(w => { try { JSON.parse(w.getAttribute('data-options')).forEach(o => { const n = parseInt(o, 10); if (n > 1900 && n < 3000 && n > maxSeen) maxSeen = n; }); } catch (e) {} });
            return { want, maxSeen };
        });
        if (yr.maxSeen && yr.maxSeen < yr.want) fails.push('year dropdowns stop at ' + yr.maxSeen + ' (< ' + yr.want + ')');
    } catch (e) { fails.push('exception: ' + e.message); }
    await context.close();
    return fails;
};
