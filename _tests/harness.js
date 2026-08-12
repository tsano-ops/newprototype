// PlanAfter prototype test harness (Playwright, file:// mode).
// The --allow-file-access-from-files flag is MANDATORY: without it every
// file:// page is its own origin, sessionStorage is not shared between
// pages, and persistence.js restores nothing → every test goes falsely red.
'use strict';
const path = require('path');
const os = require('os');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const EXEC = path.join(os.homedir(),
    'Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64',
    'Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing');

function fileUrl(rel) { return 'file://' + path.join(ROOT, rel); }

async function launch() {
    return chromium.launch({
        headless: true,
        executablePath: EXEC,
        args: ['--allow-file-access-from-files']
    });
}

// Opens a page in a FRESH context (clean storage), wires error collection.
// Returns { page, errors, context }. `errors` keeps filling on navigation —
// navigate with page.goto(fileUrl(...)) to stay in the SAME tab (sessionStorage).
async function openPage(browser, rel, settleMs) {
    const context = await browser.newContext();
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push('[pageerror] ' + e.message));
    page.on('console', m => {
        if (m.type() !== 'error') return;
        const t = m.text();
        // Missing optional assets over file:// are noise, not failures.
        if (/Failed to load resource|net::ERR_FILE_NOT_FOUND/.test(t)) return;
        errors.push('[console] ' + t);
    });
    await page.goto(fileUrl(rel));
    await page.waitForTimeout(settleMs || 1200);
    return { page, errors, context };
}

module.exports = { launch, openPage, fileUrl, ROOT, EXEC };
