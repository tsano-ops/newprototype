// PlanAfter prototype persistence layer.
// Mirrors window.peopleStore + window.entriesStore + window.planOwnerPhoto to
// localStorage so data survives a full page reload. No backend yet — purely
// client-side. Storage namespace: planafter:<store>:v1 — bump version when
// shape changes incompatibly.
//
// Load order (in profile.html): peopleStore.js → entriesStore.js → persistence.js
// On script load: read localStorage and OVERRIDE the in-memory defaults from
// peopleStore.js / entriesStore.js when persisted data exists.
//
// After each mutation, callers invoke window.paAutoSave() (debounced ~500ms).
// Or window.paSaveAll() / paSavePeople() / paSaveEntries() / paSavePhoto()
// for explicit immediate save.
(function() {
    'use strict';

    const KEY_PEOPLE  = 'planafter:peopleStore:v2';   // bumped 2026-05-18 — grandparent links swapped (Jane+John Smith → Robert's parents, Ben White → Mary's father). Old v1 cache forced to clear.
    // Bumped to v2 on 2026-05-11 — seed data for Sarah's Essential Info entries
    // was overhauled with full canonical fields/timeline/notes per pragmatic
    // schema. Old localStorage v1 cache is ignored so fresh seed loads.
    const KEY_ENTRIES = 'planafter:entriesStore:v7';   // v7: + asset-bank-main documents (Violetka 2026-06-06)
    const KEY_PHOTO   = 'planafter:planOwnerPhoto:v1';
    // Списък на seed id-тата, познати при последния save — за да различаваме
    // "нов seed запис" (влива се) от "изтрит от потребителя" (остава изтрит).
    const KEY_SEEDIDS = 'planafter:knownSeedIds:v1';

    /* ── Demo-safe persistence (Violetka 2026-07-31) ───────────────────────
       "трябва да мога да добавям и трия записи — но ако не ти кажа изрично,
       не запомняй тези промени."
       So: every change is written to sessionStorage — it survives reloads
       while she works, and disappears when the browser session ends, leaving
       Sarah's canonical example intact. localStorage is only written when she
       explicitly keeps the changes (paKeepChanges()), which becomes the new
       baseline from then on. */
    const MODE_KEY = 'planafter:persistMode';
    function isPermanent() {
        try { return localStorage.getItem(MODE_KEY) === 'permanent'; } catch (e) { return false; }
    }

    function loadJSON(key) {
        try {
            const raw = sessionStorage.getItem(key) || localStorage.getItem(key);
            if (!raw) return null;
            return JSON.parse(raw);
        } catch (e) {
            console.warn('[PA persistence] load failed for', key, e);
            return null;
        }
    }

    function saveJSON(key, val) {
        try {
            const json = JSON.stringify(val);
            sessionStorage.setItem(key, json);          // always: this session
            if (isPermanent()) localStorage.setItem(key, json);   // only when kept
            return true;
        } catch (e) {
            // QuotaExceededError or serialization error — surface to user
            console.warn('[PA persistence] save failed for', key, e);
            if (e && e.name === 'QuotaExceededError') {
                console.error('[PA persistence] localStorage quota exceeded — data NOT saved. Consider clearing old uploaded files.');
            }
            return false;
        }
    }

    // ── Public API ────────────────────────────────────────────────────────
    window.paLoadAll = function paLoadAll() {
        // Capture the in-memory seed BEFORE overwriting with localStorage so
        // we can run a non-destructive merge below (preserves user edits but
        // ensures any new seed-side relationship-date fields like custom
        // milestones get added).
        const seedSnapshot = (window.peopleStore || []).map(p => ({
            id: p.id,
            relationships: Array.isArray(p.relationships) ? p.relationships.map(r => ({ toId: r.toId, dates: r.dates ? Object.assign({}, r.dates) : null })) : []
        }));
        /* FULL seed snapshot — lets paRestoreSeedPerson() bring back a canonical
           record (with its relationship edges) after an accidental delete.
           Violetka 2026-07-31: "изтрих рекорда на Джон — искам да ми го върнеш". */
        try {
            window.__paSeedPeople = JSON.parse(JSON.stringify(window.peopleStore || []));
        } catch (e) { window.__paSeedPeople = []; }
        try {
            window.__paSeedEntries = JSON.parse(JSON.stringify(window.entriesStore || []));
        } catch (e) { window.__paSeedEntries = []; }
        const people = loadJSON(KEY_PEOPLE);
        if (Array.isArray(people) && people.length) {
            // Mutate in place so any module that captured a reference to the
            // original array still sees the loaded data.
            window.peopleStore.length = 0;
            people.forEach(p => window.peopleStore.push(p));
            console.log('[PA persistence] loaded peopleStore:', people.length, 'records');
            // ── Non-destructive seed merge (Violetka 2026-05-15) ──
            // For each seed person/relationship, add any rel.dates keys that
            // the seed has but localStorage doesn't. Existing localStorage
            // values WIN (user edits preserved). New custom milestones or
            // canonical date additions get injected without losing data.
            try {
                seedSnapshot.forEach(seedP => {
                    const loadedP = window.peopleStore.find(x => x && x.id === seedP.id);
                    if (!loadedP || !Array.isArray(loadedP.relationships)) return;
                    seedP.relationships.forEach(seedRel => {
                        if (!seedRel || !seedRel.dates) return;
                        const loadedRel = loadedP.relationships.find(r => r && r.toId === seedRel.toId);
                        if (!loadedRel) return;        // skip if loaded data doesn't have this rel
                        loadedRel.dates = loadedRel.dates || {};
                        Object.keys(seedRel.dates).forEach(key => {
                            if (loadedRel.dates[key] === undefined || loadedRel.dates[key] === null || loadedRel.dates[key] === '') {
                                loadedRel.dates[key] = seedRel.dates[key];
                            }
                        });
                    });
                });
            } catch (e) { console.warn('[PA persistence] seed merge failed', e); }
            // ── НОВИ SEED ХОРА (2026-08-11) ────────────────────────────
            // Snapshot-ът в localStorage е пълен, затова seed записи,
            // добавени СЛЕД последния save, липсват в него. Всяко seed id,
            // което не е било познато при последния save и не е в store-а,
            // е ново → възстановява се с всичките му ръбове. Изтритите от
            // потребителя seed хора са били познати → остават изтрити.
            try {
                const knownSeedIds = loadJSON(KEY_SEEDIDS);
                // Еднократен legacy списък: добавени преди механизма да пази
                // knownSeedIds (Oliver/Max — сем. на Emma; George/Margaret —
                // родителите на John, Violetka 2026-08-11).
                const LEGACY_NEW_SEEDS = ['ob', 'mxb', 'gj', 'mj'];
                const isKnown = function (id) {
                    return Array.isArray(knownSeedIds)
                        ? knownSeedIds.indexOf(id) !== -1
                        : LEGACY_NEW_SEEDS.indexOf(id) === -1;
                };
                (window.__paSeedPeople || []).forEach(function (sp) {
                    if (!sp || !sp.id || isKnown(sp.id)) return;
                    if (window.peopleStore.some(function (x) { return x && x.id === sp.id; })) return;
                    if (typeof window.paRestoreSeedPerson === 'function') {
                        window.paRestoreSeedPerson(sp.id);
                        console.log('[PA persistence] new seed person merged:', sp.id);
                    }
                });
            } catch (e) { console.warn('[PA persistence] new-seed merge failed', e); }
        }
        const entries = loadJSON(KEY_ENTRIES);
        if (entries && typeof entries === 'object') {
            // entriesStore is an object keyed by record id (e.g. 'sj') with
            // categorised arrays inside. Replace top-level keys in place.
            if (window.entriesStore && typeof window.entriesStore === 'object') {
                Object.keys(window.entriesStore).forEach(k => delete window.entriesStore[k]);
                Object.keys(entries).forEach(k => { window.entriesStore[k] = entries[k]; });
            } else {
                window.entriesStore = entries;
            }
            console.log('[PA persistence] loaded entriesStore');
        }
        const photo = loadJSON(KEY_PHOTO);
        if (typeof photo === 'string' && photo) {
            window.planOwnerPhoto = photo;
            console.log('[PA persistence] loaded planOwnerPhoto');
        }
    };

    /* ── Restore a deleted canonical (seed) person ─────────────────────────
       Re-inserts the record in its original position and rebuilds every edge
       the seed had — both the person's own relationships and the ones other
       people held toward them. Never touches unrelated user edits. */
    window.paRestoreSeedPerson = function paRestoreSeedPerson(personId) {
        const seed = window.__paSeedPeople || [];
        const seedPerson = seed.find(p => p && p.id === personId);
        if (!seedPerson) { console.warn('[PA restore] no seed record for', personId); return false; }
        const store = window.peopleStore || [];
        let clone = store.find(p => p && p.id === personId);
        const wasPresent = !!clone;
        if (!wasPresent) {
            // Re-insert at the seed's original index so ordering stays canonical
            const seedIndex = seed.findIndex(p => p && p.id === personId);
            clone = JSON.parse(JSON.stringify(seedPerson));
            if (seedIndex >= 0 && seedIndex <= store.length) store.splice(seedIndex, 0, clone);
            else store.push(clone);
        } else {
            /* The record survived but its edges may have been stripped (a person
               with no relationship to the Plan Owner disappears from My Family,
               the tree and the timeline). Restore the seed edges it is missing. */
            clone.relationships = Array.isArray(clone.relationships) ? clone.relationships : [];
            (seedPerson.relationships || []).forEach(function (seedRel) {
                if (!seedRel) return;
                if (!clone.relationships.some(r => r && r.toId === seedRel.toId)) {
                    clone.relationships.push(JSON.parse(JSON.stringify(seedRel)));
                }
            });
        }

        // Rebuild the edges OTHER people had toward this person (the delete
        // cascade stripped them). Seed is the source of truth for those.
        seed.forEach(seedOther => {
            if (!seedOther || seedOther.id === personId) return;
            const rels = Array.isArray(seedOther.relationships) ? seedOther.relationships : [];
            const seedEdge = rels.find(r => r && r.toId === personId);
            if (!seedEdge) return;
            const liveOther = store.find(p => p && p.id === seedOther.id);
            if (!liveOther) return;
            liveOther.relationships = Array.isArray(liveOther.relationships) ? liveOther.relationships : [];
            if (!liveOther.relationships.some(r => r && r.toId === personId)) {
                liveOther.relationships.push(JSON.parse(JSON.stringify(seedEdge)));
            }
        });

        // Drop any of the restored person's edges that point at people who no
        // longer exist (they may have been deleted meanwhile).
        clone.relationships = (clone.relationships || []).filter(r =>
            r && store.some(p => p && p.id === r.toId));

        /* ── Entries: bring back this person's own entries and re-link every
           entry that used to mention them (the delete cascade stripped both). */
        try {
            const seedEntries = window.__paSeedEntries;
            const live = window.entriesStore;
            if (Array.isArray(seedEntries) && Array.isArray(live)) {
                seedEntries.forEach(function (se) {
                    if (!se) return;
                    if (se.ownerId === personId && !live.some(e => e && e.id === se.id)) {
                        live.push(JSON.parse(JSON.stringify(se)));           // his own entries
                    }
                    const mentions = (Array.isArray(se.relatedTo) && se.relatedTo.indexOf(personId) > -1)
                                  || (Array.isArray(se.linkedContactIds) && se.linkedContactIds.indexOf(personId) > -1);
                    if (!mentions) return;
                    const liveEntry = live.find(e => e && e.id === se.id);
                    if (!liveEntry) return;
                    if (Array.isArray(se.relatedTo) && se.relatedTo.indexOf(personId) > -1) {
                        liveEntry.relatedTo = Array.isArray(liveEntry.relatedTo) ? liveEntry.relatedTo : [];
                        if (liveEntry.relatedTo.indexOf(personId) === -1) liveEntry.relatedTo.push(personId);
                    }
                    if (Array.isArray(se.linkedContactIds) && se.linkedContactIds.indexOf(personId) > -1) {
                        liveEntry.linkedContactIds = Array.isArray(liveEntry.linkedContactIds) ? liveEntry.linkedContactIds : [];
                        if (liveEntry.linkedContactIds.indexOf(personId) === -1) liveEntry.linkedContactIds.push(personId);
                    }
                });
            }
        } catch (e) { console.warn('[PA restore] entries restore failed', e); }

        if (typeof window.paSaveAll === 'function') window.paSaveAll();
        else if (typeof window.paSavePeople === 'function') window.paSavePeople();
        if (typeof window.renderFamilyDirectory === 'function') { try { window.renderFamilyDirectory(); } catch (e) {} }
        if (typeof window.renderNetworkDirectory === 'function') { try { window.renderNetworkDirectory(); } catch (e) {} }
        console.log('[PA restore]', wasPresent ? 'repaired links for' : 'restored', personId, '(' + (clone.name || personId) + ')');
        return true;
    };

    /* Where is this record? Reports store presence, every edge pointing at it,
       and whether the Plan Owner still links to it (which is what makes it
       visible in My Family / the tree / the timeline). */
    window.paDiagnosePerson = function paDiagnosePerson(personId) {
        const store = window.peopleStore || [];
        const rec = store.find(p => p && p.id === personId);
        const inbound = store
            .filter(p => p && Array.isArray(p.relationships) && p.relationships.some(r => r && r.toId === personId))
            .map(p => p.id + ' → ' + (p.relationships.find(r => r.toId === personId).type || '?'));
        const owner = store.find(p => p && p.id === 'sj');
        const ownerEdge = owner && (owner.relationships || []).find(r => r && r.toId === personId);
        const report = {
            id: personId,
            inStore: !!rec,
            name: rec ? (rec.name || rec.firstName) : null,
            ownEdges: rec ? (rec.relationships || []).map(r => r.toId + ':' + r.type) : [],
            inboundEdges: inbound,
            planOwnerLinks: ownerEdge ? (ownerEdge.type + (ownerEdge.specificRole ? ' / ' + ownerEdge.specificRole : '')) : null,
            visibleInDirectory: !!document.querySelector('[data-person-id="' + personId + '"]'),
            ownEntries: (Array.isArray(window.entriesStore) ? window.entriesStore.filter(e => e && e.ownerId === personId).length : 0),
            mentionedInEntries: (Array.isArray(window.entriesStore) ? window.entriesStore.filter(e => e && ((e.relatedTo || []).indexOf(personId) > -1 || (e.linkedContactIds || []).indexOf(personId) > -1)).length : 0),
            inSavedStorage: (function () {
                try { return (JSON.parse(localStorage.getItem(KEY_PEOPLE)) || []).some(p => p && p.id === personId); }
                catch (e) { return false; }
            })()
        };
        console.table ? console.table(report) : console.log(report);
        return report;
    };

    /* Which canonical people are currently missing from the store */
    window.paMissingSeedPeople = function paMissingSeedPeople() {
        const store = window.peopleStore || [];
        return (window.__paSeedPeople || [])
            .filter(sp => sp && !store.find(p => p && p.id === sp.id))
            .map(sp => ({ id: sp.id, name: sp.name || sp.firstName || sp.id }));
    };

    /* Keep the current state permanently — the explicit "remember this" */
    window.paKeepChanges = function paKeepChanges() {
        try {
            localStorage.setItem(MODE_KEY, 'permanent');
            localStorage.setItem(KEY_PEOPLE,  JSON.stringify(window.peopleStore  || []));
            localStorage.setItem(KEY_ENTRIES, JSON.stringify(window.entriesStore || []));
            localStorage.setItem(KEY_PHOTO,   JSON.stringify(window.planOwnerPhoto || ''));
            console.log('[PA persistence] changes kept — this is the new baseline');
            return true;
        } catch (e) { console.warn('[PA persistence] keep failed', e); return false; }
    };

    /* Back to Sarah's canonical example — drops session edits and any kept baseline */
    window.paResetDemo = function paResetDemo() {
        try {
            [KEY_PEOPLE, KEY_ENTRIES, KEY_PHOTO].forEach(function (k) {
                sessionStorage.removeItem(k); localStorage.removeItem(k);
            });
            localStorage.removeItem(MODE_KEY);
            console.log('[PA persistence] demo reset — reloading with the canonical example');
            location.reload();
        } catch (e) { console.warn('[PA persistence] reset failed', e); }
    };

    /* Drop only this session's experiments, keep the saved baseline */
    window.paDiscardSessionChanges = function paDiscardSessionChanges() {
        try {
            [KEY_PEOPLE, KEY_ENTRIES, KEY_PHOTO].forEach(function (k) { sessionStorage.removeItem(k); });
            location.reload();
        } catch (e) {}
    };

    window.paSavePeople  = function() {
        try { saveJSON(KEY_SEEDIDS, (window.__paSeedPeople || []).map(function (p) { return p && p.id; }).filter(Boolean)); } catch (e) {}
        return saveJSON(KEY_PEOPLE,  window.peopleStore  || []);
    };
    window.paSaveEntries = function() { return saveJSON(KEY_ENTRIES, window.entriesStore || {}); };
    window.paSavePhoto   = function() { return saveJSON(KEY_PHOTO,   window.planOwnerPhoto || ''); };

    window.paSaveAll = function paSaveAll() {
        const okP = window.paSavePeople();
        const okE = window.paSaveEntries();
        const okI = window.paSavePhoto();
        return okP && okE && okI;
    };

    // Debounced auto-save — call freely after any mutation. Coalesces multiple
    // mutations within ~500ms into a single localStorage write.
    let saveTimer = null;
    window.paAutoSave = function paAutoSave() {
        if (saveTimer) clearTimeout(saveTimer);
        saveTimer = setTimeout(() => { window.paSaveAll(); saveTimer = null; }, 500);
    };

    // ── Dev utilities ─────────────────────────────────────────────────────
    // Wipe all PA data and reload (full reset to seed defaults).
    window.paClearStorage = function paClearStorage() {
        if (!confirm('Clear all PlanAfter prototype data and reload?\n\nThis cannot be undone (no backup).')) return;
        localStorage.removeItem(KEY_PEOPLE);
        localStorage.removeItem(KEY_ENTRIES);
        localStorage.removeItem(KEY_PHOTO);
        location.reload();
    };

    // Export current state as JSON file (downloadable backup).
    window.paExportJson = function paExportJson() {
        const dump = {
            version: 1,
            exportedAt: new Date().toISOString(),
            peopleStore:    window.peopleStore    || [],
            entriesStore:   window.entriesStore   || {},
            planOwnerPhoto: window.planOwnerPhoto || ''
        };
        const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `planafter-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 0);
    };

    // Import JSON backup (replaces in-memory state + localStorage). Triggers
    // a full reload so all UI re-renders from fresh state.
    window.paImportJson = function paImportJson() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json,.json';
        input.onchange = (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const dump = JSON.parse(ev.target.result);
                    if (Array.isArray(dump.peopleStore)) saveJSON(KEY_PEOPLE, dump.peopleStore);
                    if (dump.entriesStore && typeof dump.entriesStore === 'object') saveJSON(KEY_ENTRIES, dump.entriesStore);
                    if (typeof dump.planOwnerPhoto === 'string') saveJSON(KEY_PHOTO, dump.planOwnerPhoto);
                    alert('Backup imported. Reloading…');
                    location.reload();
                } catch (err) {
                    alert('Invalid backup file: ' + err.message);
                }
            };
            reader.readAsText(file);
        };
        input.click();
    };

    // Storage size in KB (rough — JSON length).
    window.paStorageInfo = function paStorageInfo() {
        const p = (localStorage.getItem(KEY_PEOPLE)  || '').length;
        const e = (localStorage.getItem(KEY_ENTRIES) || '').length;
        const i = (localStorage.getItem(KEY_PHOTO)   || '').length;
        return {
            peopleStoreKB:  Math.round(p / 1024 * 10) / 10,
            entriesStoreKB: Math.round(e / 1024 * 10) / 10,
            photoKB:        Math.round(i / 1024 * 10) / 10,
            totalKB:        Math.round((p + e + i) / 1024 * 10) / 10
        };
    };

    // ── Initial load ──────────────────────────────────────────────────────
    // Fire immediately if document is already past loading (this script may be
    // included with `defer` or at end of body); otherwise wait for DOM ready
    // so peopleStore.js / entriesStore.js have run their default seeds first.
    /* Restore-by-URL: open any page with ?restore=<id> (or ?restore=all) to
       bring back a canonical record deleted by mistake. Runs right after the
       store loads, then cleans the parameter out of the address bar. */
    function handleRestoreParam() {
        var id;
        try { id = new URLSearchParams(location.search).get('restore'); } catch (e) { return; }
        if (!id) return;
        var done = [];
        if (id === 'all') {
            (window.paMissingSeedPeople() || []).forEach(function (m) {
                if (window.paRestoreSeedPerson(m.id)) done.push(m.name);
            });
        } else if (window.paRestoreSeedPerson(id)) {
            var p = (window.peopleStore || []).find(function (x) { return x && x.id === id; });
            done.push(p ? (p.name || id) : id);
        }
        if (done.length && typeof window.showSystemPopup === 'function') {
            setTimeout(function () {
                /* neutral confirmation flavour — not the destructive red one */
                var ov = document.getElementById('unsavedOverlay');
                if (ov) ov.classList.add('is-info');
                window.showSystemPopup({
                    title: 'Record restored',
                    hideDiscard: true,
                    body: done.join(', ') + (done.length === 1 ? ' is back in your family, with the original relationships.' : ' are back, with their original relationships.'),
                    actionLabel: 'OK',
                    onAction: function () {
                        var o = document.getElementById('unsavedOverlay');
                        if (o) o.classList.remove('is-info');
                        location.reload();
                    }
                });
            }, 600);
        }
        try {
            var url = new URL(location.href);
            url.searchParams.delete('restore');
            history.replaceState({}, '', url.toString());
        } catch (e) {}
    }

    /* ── Seed integrity pass ───────────────────────────────────────────────
       The canonical demo family is the spine of the prototype: if one of those
       records (or its Plan Owner link) went missing, every surface that groups
       by relationship — My Family, the tree, the timeline — silently loses the
       person. This pass restores what is missing on load. Records the user
       created themselves are never touched. */
    var CORE_FAMILY = ['sj', 'jj', 'em', 'li', 'ls', 'no', 'ms', 'rs', 'enzo'];
    function ensureSeedIntegrity() {
        if (typeof window.paRestoreSeedPerson !== 'function') return;
        var store = window.peopleStore || [];
        var owner = store.find(function (p) { return p && p.id === 'sj'; });
        var healed = [];
        CORE_FAMILY.forEach(function (id) {
            if (id === 'sj') return;
            var rec = store.find(function (p) { return p && p.id === id; });
            var ownerLink = owner && (owner.relationships || []).some(function (r) { return r && r.toId === id; });
            if (!rec || !ownerLink) {
                if (window.paRestoreSeedPerson(id)) healed.push(id);
            }
        });
        if (healed.length) console.log('[PA integrity] healed:', healed.join(', '));
    }

    function boot() {
        window.paLoadAll();
        ensureSeedIntegrity();
        handleRestoreParam();
        // BUGFIX (Violetka 2026-08-07): several renderers register their own
        // DOMContentLoaded handler BEFORE this file is parsed (script order),
        // so they draw from the SEED peopleStore and never see the saved one.
        // That is why a family member added from Card 3 was missing from the
        // Family Tree / directories until a second reload. Announce hydration
        // and re-run the known renderers once the real store is in memory.
        try { window.dispatchEvent(new CustomEvent('pa:store-hydrated')); } catch (e) {}
        setTimeout(function () {
            ['renderFamilyTree', 'renderFamilyDirectory', 'renderNetworkDirectory',
             'paInjectFamilyMembersIntoFRCard', 'paUpdateFamilyHeaderStats',
             'paUpdateFamilyAnalytics', 'paRecomputeFamilyTreeAnalytics']
            .forEach(function (fn) {
                if (typeof window[fn] === 'function') { try { window[fn](); } catch (e) {} }
            });
        }, 0);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
