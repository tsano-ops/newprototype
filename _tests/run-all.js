// Runs every prototype test; exit code 1 on any failure.
'use strict';
const { launch } = require('./harness');

const TESTS = [
    ['pages + F&R card', './test-pages.js'],
    ['create record from Card 3', './test-fr-card.js'],
    ['family tree lines + recenter', './test-tree.js']
];

(async () => {
    const browser = await launch();
    let failed = 0;
    for (const [name, mod] of TESTS) {
        process.stdout.write('• ' + name + ' … ');
        let fails;
        try { fails = await require(mod)(browser); }
        catch (e) { fails = ['runner exception: ' + e.message]; }
        if (!fails.length) console.log('✓ PASS');
        else {
            failed++;
            console.log('✗ FAIL');
            fails.forEach(f => console.log('    - ' + f));
        }
    }
    await browser.close();
    console.log(failed ? '\n' + failed + ' test(s) failed.' : '\nAll green.');
    process.exit(failed ? 1 : 0);
})();
