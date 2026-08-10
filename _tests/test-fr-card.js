// Create a new record from Card 3 (F&R) end-to-end, then see it everywhere.
'use strict';
const { openPage, fileUrl } = require('./harness');

module.exports = async function (browser) {
    const fails = [];
    const { page, errors, context } = await openPage(browser, 'profile.html', 1500);
    const FIRST = 'Testchild', LAST = 'Playwright';
    try {
        await page.click('#fr-card .accordion-header');
        await page.waitForTimeout(400);
        await page.evaluate(() => { if (typeof toggleFrEdit === 'function') toggleFrEdit(true); });
        await page.waitForTimeout(300);
        await page.evaluate(() => { window.frAddMember && frAddMember('child'); });
        await page.waitForTimeout(300);
        await page.evaluate(() => { window.paFRAddCreateNew && paFRAddCreateNew('child'); });
        await page.waitForTimeout(500);
        const filled = await page.evaluate(([fn, ln]) => {
            const q = s => document.querySelector(s);
            const set = (sel, v) => { const el = q(sel); if (!el) return false; el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); return true; };
            const okF = set('.lsc-edit-firstname', fn);
            const okL = set('.lsc-edit-familyname', ln);
            set('.lsc-edit-dob-year', '2010'); set('.lsc-edit-dob-month', 'March'); set('.lsc-edit-dob-day', '5');
            const role = q('.lsc-edit-rolelayer2-picker .ee-contact-picker-value');
            if (role) role.textContent = 'Biological Son';
            return { okF, okL, role: !!role };
        }, [FIRST, LAST]);
        if (!filled.okF || !filled.okL) fails.push('form fields missing: ' + JSON.stringify(filled));
        await page.click('[onclick*="paFRAddSaveCreateNewCanonical"]');
        await page.waitForTimeout(800);
        const res = await page.evaluate(([fn, ln]) => {
            const p = (window.peopleStore || []).find(x => x.firstName === fn && x.familyName === ln);
            if (!p) return { found: false };
            const sj = (window.peopleStore || []).find(x => x.id === 'sj');
            return {
                found: true, id: p.id, isNew: p._isNew,
                famCat: (p.categories || []).includes('family'),
                fwd: !!(sj.relationships || []).find(r => r.toId === p.id),
                back: !!(p.relationships || []).find(r => r.toId === 'sj'),
                card: !!document.getElementById('fr-card-' + p.id)
            };
        }, [FIRST, LAST]);
        if (!res.found) fails.push('person not in peopleStore after save');
        else {
            if (res.isNew) fails.push('_isNew flag not cleared');
            if (!res.famCat) fails.push("categories missing 'family'");
            if (!res.fwd || !res.back) fails.push('relationship not bidirectional (fwd=' + res.fwd + ' back=' + res.back + ')');
            if (!res.card) fails.push('#fr-card-' + res.id + ' not rendered');
        }
        // SAME TAB navigation → sessionStorage persistence must carry the person.
        for (const target of ['family.html', 'family-tree.html']) {
            await page.goto(fileUrl(target));
            await page.waitForTimeout(1400);
            const seen = await page.evaluate(n => document.body.innerText.includes(n), FIRST + ' ' + LAST);
            if (!seen) fails.push(FIRST + ' ' + LAST + ' not visible on ' + target);
        }
    } catch (e) { fails.push('exception: ' + e.message); }
    errors.forEach(e => fails.push(e));
    await context.close();
    return fails;
};
