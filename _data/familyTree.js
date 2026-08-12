/* =============================================================
 * familyTree.js — PlanAfter Family Tree Renderer (Phase 1)
 * =============================================================
 * Builds and renders a multi-generation family tree from peopleStore.
 *
 * Canonical direction (LOCKED Violetka 2026-05-18):
 *   TOP    : Great-grandchildren → Grandchildren → Children (descendants UP)
 *   CENTER : Anchor + Spouses (left flank) + Siblings (right flank)
 *   BOTTOM : Parents → Grandparents → Great-grandparents (ancestors DOWN)
 *
 * This matches the golden-tree artwork behind the canvas — branches up,
 * roots down — and it is what the code below actually does. (The comment
 * previously stated the opposite; corrected, no code change.)
 *
 * Default anchor = Plan Owner ('sj'). Click-to-recenter (Phase 2) will
 * change anchor via window.__paTreeFocusId state.
 *
 * Public API:
 *   window.paBuildTreeForAnchor(anchorId, opts) → layout object
 *   window.paRenderTree(layout, container)       → mutates container
 *   window.paFamilyTreeMount(anchorId, opts)     → convenience init
 *
 * Layout output shape:
 *   {
 *     anchor: { person, x, y },
 *     ancestors:    [[gen1=parents], [gen2=grandparents], ...],
 *     descendants:  [[gen1=children], [gen2=grandchildren], ...],
 *     spouses:      [{ person, type: 'current'|'ex', dates }],
 *     siblings:     [person, ...],
 *     inLaws:       [{ person, throughSpouseId }],
 *     couples:      [{ p1Id, p2Id, type, childrenIds }],
 *     ghosts:       [person, ...]   // in-laws + placeholder slots
 *   }
 */
(function () {
    'use strict';

    // ────────────────────────────────────────────────────────────
    // Layout constants — PlanAfter spec, Violetka 2026-05-18
    // ────────────────────────────────────────────────────────────
    var CARD_W = 140;
    var CARD_H = 64;
    var GEN_GAP = 120;       // vertical gap between generations
    var SIBLING_GAP = 20;    // horizontal gap between siblings
    var COUPLE_GAP = 40;     // horizontal gap inside a couple
    var GHOST_OPACITY = 0.5; // in-law / placeholder cards

    // ────────────────────────────────────────────────────────────
    // Helpers
    // ────────────────────────────────────────────────────────────
    function peopleById(id) {
        if (!id || !Array.isArray(window.peopleStore)) return null;
        return window.peopleStore.find(function (p) { return p && p.id === id; }) || null;
    }

    function relsOf(person) {
        return (person && Array.isArray(person.relationships)) ? person.relationships : [];
    }

    function isParentType(t) {
        return /^(parent|step-parent|adoptive-parent|foster-parent|mother|father)$/i.test(String(t || ''));
    }
    function isChildType(t) {
        return /^(child|step-child|adopted-child|foster-child|son|daughter|stepson|stepdaughter)$/i.test(String(t || ''));
    }
    function isSpouseType(t) {
        return /^(spouse|husband|wife|partner|civil-partner|fianc)/i.test(String(t || ''));
    }
    function isFormerSpouseType(t) {
        return /^(former-|ex-|ex)/i.test(String(t || ''));
    }
    function isSiblingType(t) {
        return /^(sibling|brother|sister|half-sibling|step-sibling)$/i.test(String(t || ''));
    }

    // ────────────────────────────────────────────────────────────
    // Graph traversal — build layout from anchor outward
    // ────────────────────────────────────────────────────────────
    function paBuildTreeForAnchor(anchorId, opts) {
        opts = opts || {};
        var depthUp = (opts.depthUp != null ? opts.depthUp : 2);     // generations of ancestors
        var depthDown = (opts.depthDown != null ? opts.depthDown : 2); // generations of descendants
        var includeInLaws = (opts.includeInLaws !== false);

        var anchor = peopleById(anchorId);
        if (!anchor) return null;

        var layout = {
            anchor: anchor,
            ancestors: [],       // index 0 = parents, 1 = grandparents, 2 = great-grandparents
            descendants: [],     // index 0 = children, 1 = grandchildren, 2 = great-grandchildren
            spouses: [],         // current spouses
            exSpouses: [],       // former spouses
            siblings: [],
            inLaws: [],
            descendantSpouses: [],
            couples: [],
            ghosts: []
        };

        // ── 1. Spouses & ex-spouses (immediate-family row, same gen as anchor) ──
        var seenSpouseIds = {};
        relsOf(anchor).forEach(function (r) {
            if (!r || !r.toId || seenSpouseIds[r.toId]) return;
            var p = peopleById(r.toId);
            if (!p) return;
            if (isFormerSpouseType(r.type)) {
                layout.exSpouses.push({ person: p, type: 'ex', dates: r.dates || {} });
                seenSpouseIds[r.toId] = true;
            } else if (isSpouseType(r.type)) {
                layout.spouses.push({ person: p, type: 'current', dates: r.dates || {} });
                seenSpouseIds[r.toId] = true;
            }
        });

        // ── 2. Parents (gen 1 up) ──
        var parents = [];
        var parentIds = {};
        relsOf(anchor).forEach(function (r) {
            if (!r || !r.toId) return;
            if (isParentType(r.type)) {
                var p = peopleById(r.toId);
                if (p && !parentIds[p.id]) {
                    parents.push(p);
                    parentIds[p.id] = true;
                }
            }
        });
        if (parents.length) layout.ancestors.push(parents);

        // ── 3. Grandparents+ (recursive walk up) ──
        for (var lvl = 1; lvl < depthUp; lvl++) {
            var prevGen = layout.ancestors[lvl - 1] || [];
            if (!prevGen.length) break;
            var thisGen = [];
            var thisGenIds = {};
            prevGen.forEach(function (parent) {
                relsOf(parent).forEach(function (r) {
                    if (!r || !r.toId || !isParentType(r.type)) return;
                    var gp = peopleById(r.toId);
                    if (gp && !thisGenIds[gp.id] && gp.id !== anchorId) {
                        thisGen.push(gp);
                        thisGenIds[gp.id] = true;
                    }
                });
            });
            if (!thisGen.length) break;
            layout.ancestors.push(thisGen);
        }

        // ── 4. Siblings (same gen as anchor) — share a parent with anchor ──
        var siblingIds = {};
        if (parents.length) {
            parents.forEach(function (parent) {
                relsOf(parent).forEach(function (r) {
                    if (!r || !r.toId || !isChildType(r.type)) return;
                    if (r.toId === anchorId) return; // skip anchor itself
                    var sib = peopleById(r.toId);
                    if (sib && !siblingIds[sib.id]) {
                        layout.siblings.push(sib);
                        siblingIds[sib.id] = true;
                    }
                });
            });
        }
        // DIRECT sibling edges render too (Violetka 2026-08-10: "добавих
        // Test като брат на Джон и не се вижда никъде" — John has NO
        // recorded parents, so the shared-parent walk can never find his
        // brother; the stored edge is the only truth). Both directions.
        relsOf(anchor).forEach(function (r) {
            if (!r || !r.toId || !/sibling/i.test(String(r.type || ''))) return;
            var sib = peopleById(r.toId);
            if (sib && !siblingIds[sib.id] && !sib._isNew) {
                layout.siblings.push(sib);
                siblingIds[sib.id] = true;
            }
        });
        (window.peopleStore || []).forEach(function (p) {
            if (!p || p.id === anchorId || siblingIds[p.id] || p._isNew) return;
            var pointsBack = (p.relationships || []).some(function (r) { return r && r.toId === anchorId && /sibling/i.test(String(r.type || '')); });
            if (pointsBack) { layout.siblings.push(p); siblingIds[p.id] = true; }
        });

        // AGE ORDER (Violetka 2026-08-10, genogram standard): siblings and
        // every descendant generation render OLDEST FIRST — oldest sibling
        // sits closest to the anchor, oldest child leftmost on the row.
        // Missing dob sorts last. Insertion order was arbitrary before.
        function byAgeDesc(a, b) {
            var da = a && a.dob ? String(a.dob) : '9999';
            var db = b && b.dob ? String(b.dob) : '9999';
            return da < db ? -1 : da > db ? 1 : 0;
        }
        layout.siblings.sort(byAgeDesc);

        // ── 5. Children (gen 1 down) ──
        var children = [];
        var childIds = {};
        relsOf(anchor).forEach(function (r) {
            if (!r || !r.toId) return;
            if (isChildType(r.type)) {
                var c = peopleById(r.toId);
                if (c && !childIds[c.id]) {
                    children.push(c);
                    childIds[c.id] = true;
                }
            }
        });
        if (children.length) layout.descendants.push(children.sort(byAgeDesc));

        // ── 6. Grandchildren+ (recursive walk down) ──
        for (var dlvl = 1; dlvl < depthDown; dlvl++) {
            var prevDescGen = layout.descendants[dlvl - 1] || [];
            if (!prevDescGen.length) break;
            var thisDescGen = [];
            var thisDescGenIds = {};
            prevDescGen.forEach(function (parent) {
                relsOf(parent).forEach(function (r) {
                    if (!r || !r.toId || !isChildType(r.type)) return;
                    var gc = peopleById(r.toId);
                    if (gc && !thisDescGenIds[gc.id] && gc.id !== anchorId) {
                        thisDescGen.push(gc);
                        thisDescGenIds[gc.id] = true;
                    }
                });
            });
            if (!thisDescGen.length) break;
            layout.descendants.push(thisDescGen.sort(byAgeDesc));
        }

        // ── 7. In-laws (ghost cards) — parents of each spouse ──
        if (includeInLaws) {
            layout.spouses.concat(layout.exSpouses).forEach(function (s) {
                relsOf(s.person).forEach(function (r) {
                    if (!r || !r.toId || !isParentType(r.type)) return;
                    var il = peopleById(r.toId);
                    if (il && il.id !== anchorId && !parentIds[il.id]) {
                        layout.inLaws.push({ person: il, throughSpouseId: s.person.id });
                    }
                });
            });
        }

        // ── 8. Descendant spouses — partners/exes of anchor's children
        //    (and deeper descendants). These render next to their partner
        //    in the same row so grandchildren can connect to BOTH parents.
        //    Violetka 2026-05-22.
        layout.descendantSpouses = [];
        var descSpouseSeen = {};
        (layout.descendants || []).forEach(function (gen, genIdx) {
            gen.forEach(function (desc) {
                relsOf(desc).forEach(function (r) {
                    if (!r || !r.toId) return;
                    if (!(isSpouseType(r.type) || isFormerSpouseType(r.type))) return;
                    var sp = peopleById(r.toId);
                    if (!sp || sp.id === anchorId || descSpouseSeen[sp.id]) return;
                    // Skip if the spouse is ALREADY in the descendants chain
                    // (rare incest edge case but defensive).
                    var alreadyInChain = (layout.descendants || []).some(function (g) {
                        return g.some(function (p) { return p && p.id === sp.id; });
                    });
                    if (alreadyInChain) return;
                    descSpouseSeen[sp.id] = true;
                    layout.descendantSpouses.push({
                        person: sp,
                        throughDescId: desc.id,
                        genIdx: genIdx,
                        isEx: isFormerSpouseType(r.type)
                    });
                });
            });
        });

        // DRAFTS NEVER ENTER A LAYOUT (Violetka 2026-08-10): a _isNew stub
        // is a form-in-progress, not a person — filter every collection so
        // no surface can render a nameless "real" card by accident.
        var noDraft = function (p) { return p && !p._isNew; };
        layout.siblings = (layout.siblings || []).filter(noDraft);
        layout.spouses = (layout.spouses || []).filter(function (s) { return s && noDraft(s.person); });
        layout.exSpouses = (layout.exSpouses || []).filter(function (s) { return s && noDraft(s.person); });
        layout.descendants = (layout.descendants || []).map(function (g) { return g.filter(noDraft); }).filter(function (g) { return g.length; });
        layout.ancestors = (layout.ancestors || []).map(function (g) { return g.filter(noDraft); });
        layout.inLaws = (layout.inLaws || []).filter(function (il) { return il && noDraft(il.person); });
        layout.descendantSpouses = (layout.descendantSpouses || []).filter(function (ds) { return ds && noDraft(ds.person); });

        return layout;
    }

    // ────────────────────────────────────────────────────────────
    // Card HTML emitter
    // ────────────────────────────────────────────────────────────
    function escHtml(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function roleForCard(person, perspective) {
        // Full role label from the perspective of the anchor. Violetka 2026-05-18:
        // "защо махна биологица степ и тн - казах ти да намалиш шрифта" — never
        // strip the modifier (Biological / Step / Adopted / Maternal / Paternal /
        // Half / Foster); fontSize auto-shrinks via paFitFtreeRoles instead.
        //
        // Resolution order:
        //   1. relationship.specificRole on the edge ego → person
        //      (e.g. "Biological Mother", "Step Father", "Adopted Daughter")
        //   2. IN-LAW DETECTION — ego has NO direct edge to person, but ego's
        //      spouse does. Compute the in-law label (Mother/Father/Brother/
        //      Sister-in-law, Step-Son/-Daughter from spouse's prior marriage).
        //      Violetka 2026-05-19: "в съмари cards да се виждат ролите спрямо
        //      човек в средата" — in-laws were rendering with their absolute
        //      role (e.g. "Biological Mother" for Sarah's mom on John's tree).
        //   3. person.roleLayer2 — the layered taxonomy already encodes the
        //      modifier ("Biological Grandmother", "Maternal Grandmother", etc.)
        //   4. type-based plain fallback (last-resort generic label).
        if (perspective && perspective !== person.id) {
            var ego = peopleById(perspective);
            if (ego) {
                var r = relsOf(ego).find(function (rel) { return rel.toId === person.id; });
                // ── Spouse / former-spouse: ALWAYS gender-derived ─────────
                // Husband/Wife/Ex-husband/Ex-wife is purely a gender label.
                // The data's specificRole has been seen swapped (e.g. Mary's
                // edge to Robert says "Wife"). Ignore specificRole here and
                // derive from the spouse's gender. Same for ex-spouses —
                // without this, Jack's tree showed Sarah as "Plan Owner"
                // (her profile role) instead of "Ex-wife". Violetka
                // 2026-05-19 anchor audit.
                if (r && r.type) {
                    var rt = String(r.type).toLowerCase();
                    var fem = (person.gender === 'female') || /female/i.test(person.gender || '');
                    if (isFormerSpouseType(rt) || /^former-spouse$/.test(rt)) {
                        return fem ? 'Ex-Wife' : 'Ex-Husband';
                    }
                    if (isSpouseType(rt)) {
                        return fem ? 'Wife' : 'Husband';
                    }
                }
                if (r && r.specificRole) return r.specificRole;
                // ── Inferred sibling check ────────────────────────────────
                // When perspective and person share at least one parent and
                // there's no direct sibling edge, derive the label from
                // shared-parent count. Violetka 2026-05-19: Emma anchored
                // tree was labeling her half-siblings (Liam/Lisa/Noah) as
                // "Biological Son" — they share only mother Sarah, so they
                // should be "Half-brother/Half-sister" (or "Biological
                // Brother/Sister" if BOTH parents shared).
                if (!r) {
                    // ── Ancestor-level walk: is person an ancestor of ego
                    // at some level N? If yes, return grandparent/great-
                    // grandparent/etc. label. Without this, Emma's tree
                    // labeled Mary Smith as "Biological Mother" (Sarah's
                    // role) instead of "Biological Grandmother" (Emma's
                    // perspective). Violetka 2026-05-19: "Mary Smith и
                    // Robert Smith са майка и баща на Сара - те трябва
                    // да са под нея" (= grandparents from Emma's view).
                    // Both walks traverse step/adopted/foster links too and
                    // CARRY the modifier down the chain — a bio child of a
                    // step-daughter is a STEP-granddaughter, never biological.
                    // Violetka 2026-08-10: "защо Сofia в дървото на Джон е
                    // биологична дъщеря" — the walk skipped John's step-child
                    // edge to Emma and fell through to Sofia's global
                    // roleLayer2 (Emma's perspective). Never render a label
                    // authored from someone else's perspective when a chain
                    // to the anchor exists.
                    function edgeMod(rel) {
                        var t = String(rel.type || '').toLowerCase();
                        var sr = String(rel.specificRole || '');
                        if (/^step-/.test(t) || /\bstep\b|^Step-/i.test(sr)) return 'step';
                        if (/^(adopted|adoptive)-/.test(t) || /Adopt/i.test(sr)) return 'adopted';
                        if (/^foster-/.test(t) || /Foster/i.test(sr)) return 'foster';
                        return '';
                    }
                    // step outranks adopted outranks foster outranks bio —
                    // one step link anywhere makes the whole chain "Step-".
                    function chainMod(a, b) {
                        var rank = { step: 3, adopted: 2, foster: 1, '': 0 };
                        return rank[a] >= rank[b] ? a : b;
                    }
                    var ancVisited = {};
                    ancVisited[ego.id] = true;
                    var ancQueue = [{ id: ego.id, depth: 0, mod: '' }];
                    var ancLevel = -1, ancMod = '';
                    while (ancQueue.length) {
                        var node = ancQueue.shift();
                        if (node.depth > 6) continue;  // sanity cap
                        var nodePerson = peopleById(node.id);
                        if (!nodePerson) continue;
                        var parentEdges = (nodePerson.relationships || [])
                            .filter(function (rel) { return rel && /^(parent|step-parent|adoptive-parent|adopted-parent|foster-parent)$/i.test(String(rel.type)); });
                        for (var pi = 0; pi < parentEdges.length; pi++) {
                            var parId = parentEdges[pi].toId;
                            var pMod = chainMod(node.mod, edgeMod(parentEdges[pi]));
                            if (parId === person.id) { ancLevel = node.depth + 1; ancMod = pMod; break; }
                            if (!ancVisited[parId]) {
                                ancVisited[parId] = true;
                                ancQueue.push({ id: parId, depth: node.depth + 1, mod: pMod });
                            }
                        }
                        if (ancLevel !== -1) break;
                    }
                    if (ancLevel > 0) {
                        var isFemaleAnc = (person.gender === 'female') || /^female/i.test(person.gender || '');
                        // ОСИНОВЯВАНЕ = ПЪЛНО РОДСТВО (Violetka 2026-08-11 "дали да
                        // има adopted въобще"): модификаторът живее САМО на
                        // директната родител↔дете връзка. Отвъд нея веригата е
                        // чисто роднинство — без "Adoptive", но и без фалшивото
                        // "Biological" (то би било невярно). Step/Foster остават.
                        var ancPlain = (ancMod === 'adopted' && ancLevel > 1);
                        if (ancPlain) ancMod = '';
                        var preA = ancMod === 'step' ? 'Step-' : ancMod === 'adopted' ? 'Adoptive ' : ancMod === 'foster' ? 'Foster ' : (ancPlain ? '' : 'Biological ');
                        // gen=1 → parent (already handled by direct edge),
                        // gen=2 → grandparent, gen=3 → great-grandparent, etc.
                        if (ancLevel === 1) return preA + (isFemaleAnc ? 'Mother' : 'Father');
                        if (ancLevel === 2) return preA + (isFemaleAnc ? 'Grandmother' : 'Grandfather');
                        if (ancLevel === 3) return (ancMod ? preA : '') + 'Great-' + (isFemaleAnc ? 'Grandmother' : 'Grandfather');
                        return (ancLevel - 2) + '× Great-' + (isFemaleAnc ? 'Grandmother' : 'Grandfather');
                    }
                    // ── Descendant-level walk: is person a DESCENDANT of ego
                    // at some level N? If yes, return grandchild/great-
                    // grandchild label. Mirrors the ancestor walk above.
                    // Violetka 2026-05-22: TestChild (Liam's son) should
                    // render as "Biological Grandson" from Sarah's POV,
                    // not "Biological Son" (which is Liam's POV).
                    var descVisited = {};
                    descVisited[ego.id] = true;
                    var descQueue = [{ id: ego.id, depth: 0, mod: '' }];
                    var descLevel = -1, descMod = '';
                    while (descQueue.length) {
                        var dnode = descQueue.shift();
                        if (dnode.depth > 6) continue;
                        var dnodePerson = peopleById(dnode.id);
                        if (!dnodePerson) continue;
                        var childEdges = (dnodePerson.relationships || [])
                            .filter(function (rel) { return rel && /^(child|step-child|adopted-child|foster-child)$/i.test(String(rel.type)); });
                        for (var ci = 0; ci < childEdges.length; ci++) {
                            var chId = childEdges[ci].toId;
                            var cMod = chainMod(dnode.mod, edgeMod(childEdges[ci]));
                            if (chId === person.id) { descLevel = dnode.depth + 1; descMod = cMod; break; }
                            if (!descVisited[chId]) {
                                descVisited[chId] = true;
                                descQueue.push({ id: chId, depth: dnode.depth + 1, mod: cMod });
                            }
                        }
                        if (descLevel !== -1) break;
                    }
                    if (descLevel > 0) {
                        var isFemaleDesc = (person.gender === 'female') || /^female/i.test(person.gender || '');
                        // Осиновяване = пълно родство отвъд директната връзка
                        // (виж бележката в ancestor клона).
                        var descPlain = (descMod === 'adopted' && descLevel > 1);
                        if (descPlain) descMod = '';
                        var preD = descMod === 'step' ? 'Step-' : descMod === 'adopted' ? 'Adopted ' : descMod === 'foster' ? 'Foster ' : (descPlain ? '' : 'Biological ');
                        // gen=1 → child (already handled by direct edge),
                        // gen=2 → grandchild, gen=3 → great-grandchild, etc.
                        if (descLevel === 1) return preD + (isFemaleDesc ? 'Daughter' : 'Son');
                        if (descLevel === 2) return preD + (isFemaleDesc ? 'Granddaughter' : 'Grandson');
                        if (descLevel === 3) return (descMod ? preD : '') + 'Great-' + (isFemaleDesc ? 'Granddaughter' : 'Grandson');
                        return (descLevel - 2) + '× Great-' + (isFemaleDesc ? 'Granddaughter' : 'Grandson');
                    }
                    // ── Aunt / Uncle: person is a SIBLING of ego's parent
                    // (stored sibling edge or shared parent — adopted links
                    // count: Adam is Emma's Uncle). Violetka 2026-08-10.
                    var egoParentEdges = relsOf(ego).filter(function (rel) {
                        return rel && /^(parent|step-parent|adoptive-parent|adopted-parent|foster-parent)$/i.test(String(rel.type));
                    });
                    for (var ui = 0; ui < egoParentEdges.length; ui++) {
                        var egoPar = peopleById(egoParentEdges[ui].toId);
                        if (!egoPar) continue;
                        var sibEdge = relsOf(egoPar).some(function (rel) { return rel && rel.toId === person.id && /sibling/i.test(String(rel.type)); })
                            || relsOf(person).some(function (rel) { return rel && rel.toId === egoPar.id && /sibling/i.test(String(rel.type)); });
                        if (!sibEdge) {
                            var parentIdsOf = function (pp) {
                                return relsOf(pp).filter(function (rel) { return rel && /^(parent|adoptive-parent|adopted-parent)$/i.test(String(rel.type)); })
                                    .map(function (rel) { return rel.toId; });
                            };
                            var shared = parentIdsOf(egoPar).filter(function (id) { return parentIdsOf(person).indexOf(id) !== -1; });
                            sibEdge = shared.length > 0;
                        }
                        if (sibEdge) {
                            var isFemU = (person.gender === 'female') || /^female/i.test(person.gender || '');
                            return isFemU ? 'Aunt' : 'Uncle';
                        }
                    }
                    // Count BIOLOGICAL parents only (type='parent', not
                    // step/adopted/foster). A shared step-parent does NOT
                    // make two people biological siblings — it makes them
                    // step-siblings at most. Half-sibling = exactly 1 shared
                    // bio parent; full sibling = 2 shared bio parents.
                    function bioParents(p) {
                        return relsOf(p)
                            .filter(function (rel) { return rel && String(rel.type).toLowerCase() === 'parent'; })
                            .map(function (rel) { return rel.toId; });
                    }
                    function stepParents(p) {
                        return relsOf(p)
                            .filter(function (rel) { return rel && /^(step-parent|adoptive-parent|foster-parent)$/i.test(String(rel.type)); })
                            .map(function (rel) { return rel.toId; });
                    }
                    var egoBio = bioParents(ego);
                    var pBio   = bioParents(person);
                    var sharedBio = egoBio.filter(function (pid) { return pBio.indexOf(pid) !== -1; });
                    if (sharedBio.length) {
                        var isFemaleSib = (person.gender === 'female') || /^female/i.test(person.gender || '');
                        if (sharedBio.length >= 2) {
                            return isFemaleSib ? 'Biological Sister' : 'Biological Brother';
                        }
                        return isFemaleSib ? 'Half-Sister' : 'Half-Brother';
                    }
                    // No shared bio parent — but maybe a shared step parent
                    // → step-sibling (rare but valid).
                    var egoStep = stepParents(ego);
                    var pStep   = stepParents(person);
                    var sharedStep = egoBio.filter(function (pid) { return pStep.indexOf(pid) !== -1; })
                        .concat(egoStep.filter(function (pid) { return pBio.indexOf(pid) !== -1 || pStep.indexOf(pid) !== -1; }));
                    if (sharedStep.length) {
                        var isFemStep = (person.gender === 'female') || /^female/i.test(person.gender || '');
                        return isFemStep ? 'Step-Sister' : 'Step-Brother';
                    }
                }
                // ── In-law check ──────────────────────────────────────────
                // ONLY runs when ego has NO direct edge to person (otherwise
                // John's biological children would mis-resolve as "Stepson"
                // because Sarah is also their mother). Walk ego's CURRENT
                // spouses; if person has an edge from the spouse, derive the
                // in-law label. Violetka 2026-05-19.
                if (!r) {
                    var isFemale = (person.gender === 'female') || /^female/i.test(person.gender || '');
                    var spouseEdges = relsOf(ego).filter(function (rel) {
                        return rel && rel.type && isSpouseType(rel.type) && !isFormerSpouseType(rel.type);
                    });
                    for (var si = 0; si < spouseEdges.length; si++) {
                        var sp = peopleById(spouseEdges[si].toId);
                        if (!sp) continue;
                        var sr = relsOf(sp).find(function (rel) { return rel.toId === person.id; });
                        if (!sr || !sr.type) continue;
                        var t = String(sr.type).toLowerCase();
                        if (isParentType(sr.type)) return isFemale ? 'Mother-in-law' : 'Father-in-law';
                        if (t === 'sibling')       return isFemale ? 'Sister-in-law'  : 'Brother-in-law';
                        if (isChildType(sr.type))  return isFemale ? 'Stepdaughter'   : 'Stepson';
                        if (t === 'grandparent')   return isFemale ? 'Grandmother-in-law' : 'Grandfather-in-law';
                        if (t === 'grandchild')    return isFemale ? 'Step-Granddaughter' : 'Step-Grandson';
                    }
                    // Child's partner → Son/Daughter-in-Law; child's FORMER
                    // partner → Former Son/Daughter-in-Law. Violetka
                    // 2026-08-10: Mary's tree showed John as "Husband" (his
                    // global role, authored from Sarah's POV) — from Mary the
                    // truth is "Son-in-Law", Jack is "Former Son-in-Law".
                    var childEdges2 = relsOf(ego).filter(function (rel) {
                        return rel && /^(child|step-child|adopted-child|foster-child)$/i.test(String(rel.type));
                    });
                    for (var ci2 = 0; ci2 < childEdges2.length; ci2++) {
                        var kid = peopleById(childEdges2[ci2].toId);
                        if (!kid) continue;
                        var kr = relsOf(kid).find(function (rel) { return rel.toId === person.id; });
                        if (!kr || !kr.type) continue;
                        var kt = String(kr.type).toLowerCase();
                        if (isFormerSpouseType(kt)) return isFemale ? 'Former Daughter-in-Law' : 'Former Son-in-Law';
                        if (isSpouseType(kt))       return isFemale ? 'Daughter-in-Law' : 'Son-in-Law';
                    }
                }
            }
        }
        // Type-based perspective check BEFORE falling back to person.roleLayer2.
        // The edge type itself encodes the modifier (step- / adopted- /
        // foster- / half-) for the anchor's perspective — much more reliable
        // than person.roleLayer2 which was authored from someone else's
        // perspective. Violetka 2026-05-19 ("ролите спрямо човек в средата")
        // + persistence bug where specificRole gets stripped from localStorage.
        if (perspective && perspective !== person.id) {
            var ego2 = peopleById(perspective);
            if (ego2) {
                var r2 = relsOf(ego2).find(function (rel) { return rel.toId === person.id; });
                if (r2 && r2.type) {
                    var t = String(r2.type).toLowerCase();
                    var female = person.gender === 'female' || /female/i.test(person.gender || '');
                    // Step-relatives (no biological link)
                    if (t === 'step-parent')   return female ? 'Stepmother' : 'Stepfather';
                    if (t === 'step-child')    return female ? 'Stepdaughter' : 'Stepson';
                    if (t === 'step-sibling')  return female ? 'Step-Sister'  : 'Step-Brother';
                    // Adopted relatives
                    if (t === 'adoptive-parent' || t === 'adopted-parent') return female ? 'Adoptive Mother' : 'Adoptive Father';
                    if (t === 'adopted-child') return female ? 'Adopted Daughter' : 'Adopted Son';
                    // Foster relatives
                    if (t === 'foster-parent') return female ? 'Foster Mother' : 'Foster Father';
                    if (t === 'foster-child')  return female ? 'Foster Daughter' : 'Foster Son';
                    // Half-siblings
                    if (t === 'half-sibling')  return female ? 'Half-Sister' : 'Half-Brother';
                    // Biological / plain (no modifier in type) — canonical
                    // taxonomy ALWAYS keeps the "Biological" prefix on
                    // parent/child/sibling/grandparent/grandchild labels
                    // (summary_card_role_typography memory, locked 2026-05-18).
                    if (t === 'parent')        return female ? 'Biological Mother' : 'Biological Father';
                    if (t === 'child')         return female ? 'Biological Daughter' : 'Biological Son';
                    if (t === 'sibling')       return female ? 'Biological Sister' : 'Biological Brother';
                    if (t === 'grandparent')   return female ? 'Biological Grandmother' : 'Biological Grandfather';
                    if (t === 'grandchild')    return female ? 'Biological Granddaughter' : 'Biological Grandson';
                    if (isSpouseType(t))       return female ? 'Wife' : 'Husband';
                }
            }
        }
        if (person.roleLayer2) return person.roleLayer2;
        if (person.role) return person.role;
        return '';
    }
    // Back-compat alias — old call sites still reference shortRoleForCard.
    var shortRoleForCard = roleForCard;

    function dobYear(person) {
        if (!person.dob) return '';
        var m = String(person.dob).match(/^(\d{4})/);
        return m ? m[1] : '';
    }
    function dodYear(person) {
        if (!person.dod) return '';
        var m = String(person.dod).match(/^(\d{4})/);
        return m ? m[1] : '';
    }

    function initialsOf(person) {
        var f = (person.firstName || (person.name || '').split(' ')[0] || '').charAt(0);
        var l = (person.familyName || (person.name || '').split(' ').slice(-1)[0] || '').charAt(0);
        return (f + l).toUpperCase();
    }

    function buildCardHtml(person, role, opts) {
        opts = opts || {};
        var isAnchor = !!opts.isAnchor;
        var isGhost = !!opts.isGhost;
        var coupleType = opts.coupleType || '';     // 'ex' | 'current' | 'sibling' | ''
        var isDeceased = (person.lifeStatus === 'Deceased') || person.alive === false;
        // Plan Owner photo source-of-truth: window.planOwnerPhoto (localStorage-
        // backed uploaded data URL) wins over person.photo (which is empty until
        // user uploads). Same precedence used by paSyncPersonAvatars + applyPlanOwnerPhoto.
        // Without this, Sarah's uploaded photo never appeared in dynamically rendered
        // ftree cards (e.g. when viewing Jack Daniel's family branch — Sarah's card
        // is dynamic and was rendered with empty photo → fell back to "no avatar").
        var photo = (person.id === 'sj' && typeof window !== 'undefined' && window.planOwnerPhoto)
            ? window.planOwnerPhoto
            : (person.photo || '');
        var initials = initialsOf(person);
        // Full-date + Age string on the summary card (Violetka 2026-05-21
        // "wmesto bord - da e cqlata data .ageX"):
        //   Living:    "Sep 5, 2008 · Age 18"
        //   Deceased:  "Sep 5, 2008 – Aug 15, 2010 · Age 60"
        //   No dob:    ""
        function fmtDate(s) {
            if (!s) return '';
            var d = new Date(s);
            if (isNaN(d.getTime())) return '';
            return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        }
        function yearOf(s) {
            if (!s) return null;
            var m = String(s).match(/^(\d{4})/);
            return m ? parseInt(m[1], 10) : null;
        }
        var dobStr = fmtDate(person.dob);
        var dodStr = fmtDate(person.dod);
        var dobY = yearOf(person.dob);
        var dodY = yearOf(person.dod);
        // Canonical date format (Violetka 2026-05-22 LOCKED):
        //   Living:    "Mar 15, 1950 (Age 75)"           ← Age in parentheses
        //   Deceased:  "Oct 17, 1927 • June 8, 2007"    ← bullet between dates, NO age
        //   No dob:    ""
        // The bullet is wrapped in .ftree-meta-dot — extra opacity reduction
        // so it doesn't read more prominent than the dates (Violetka noted
        // the dot opacity felt like 1 vs the muted date text).
        var yearStr = '';
        if (dobStr) {
            if (isDeceased) {
                yearStr = escHtml(dobStr) + (dodStr
                    ? ' <span class="ftree-meta-dot">•</span> ' + escHtml(dodStr)
                    : '');
            } else {
                var ageLiv = (typeof window.paAgeOf === 'function' && person.dob) ? window.paAgeOf(person.dob) : ((dobY != null) ? (new Date().getFullYear() - dobY) : null);
                yearStr = escHtml(dobStr) + (ageLiv != null && ageLiv >= 0 ? ' (Age ' + ageLiv + ')' : '');
            }
        }
        var lifeDotCls = isDeceased ? 'deceased' : 'alive';
        var classes = ['ftree-card'];
        if (isAnchor) classes.push('ftree-card-anchor');
        if (isGhost)  classes.push('ftree-card-ghost');
        if (isDeceased) classes.push('ftree-card-deceased');
        if (coupleType === 'ex') classes.push('ftree-card-ex');

        var avatarHtml = photo
            ? '<img src="' + escHtml(photo) + '" alt="' + escHtml(person.name || '') + '">'
            : '<div class="ftree-initials">' + escHtml(initials) + '</div>';

        // Match the ORIGINAL hardcoded card structure (240×80 glass pill) per
        // Violetka 2026-05-18: "върни сумари кардс какъвто бяха в семейното
        // дърво — само подредбата ще е различна и функционалностите".
        // Same shell as the legacy template: .ftree-avatar (img + life-dot),
        // .ftree-info (name/role/meta), and the canonical + button below.
        // The onclick on the OUTER card triggers click-to-recenter; the
        // + button (now ⋯ menu) opens the per-card actions menu.
        // Branch tooltip on ex-spouse cards — "Click to view the family
        // branch of [First Name]". Matches MyHeritage's hover affordance.
        // Violetka 2026-05-28: only show tooltip when there are actually
        // hidden relatives to reveal — otherwise it's misleading copy.
        // A bare ex-spouse with no parents/siblings/extended in peopleStore
        // would expand to nothing; suppress the tooltip in that case.
        var branchTooltip = '';
        if (coupleType === 'ex' && (opts.hasHiddenAncestors || opts.hasHiddenDescendants || opts.hasHiddenSiblings)) {
            var firstName = person.firstName || (person.name || '').split(' ')[0] || 'this person';
            branchTooltip = 'data-branch-tooltip="Click to view the family branch of ' + escHtml(firstName) + '" ';
        }
        // ── Hidden-relatives indicator chip (MyHeritage canonical pattern).
        // Two small grey pills connected by a short line, positioned on the
        // EDGE of the card pointing toward where the hidden generation lives.
        //   • Hidden parents (ancestors not shown)   → chip BELOW the card
        //     (parents are below in our canopy direction)
        //   • Hidden children (descendants not shown) → chip ABOVE the card
        //   The chip is purely visual (the whole card already click-recenters).
        //   Tooltip: "Click to view the family branch of <First Name>".
        // Violetka 2026-05-19: "ако сложа родителите на Джак - не го виждам
        // в моето (на Сара) дърво - но го видам в неговото и в това на Ема
        // като баба и дядо ... посоките на деца и родители са наобратно".
        // DIRECTIONAL CHIP with COUNT (Violetka 2026-08-10, replaces the two
        // "glasses" circles — Ancestry/MyHeritage practice: the indicator
        // must say DIRECTION + HOW MANY + look clickable). ▴/▾ typographic
        // chevron points toward the hidden generation in our canopy
        // (descendants above, ancestors below). Shown only when count > 0.
        var chipBelow = opts.hasHiddenAncestors
            ? '<span class="ftree-hidden-chip ftree-hidden-chip-below" title="Още ' + (opts.hiddenAncestorsCount || '') + ' скрити — отвори дървото на този човек" aria-hidden="true"><i>▾</i><b>' + (opts.hiddenAncestorsCount || '') + '</b></span>' : '';
        var chipAbove = opts.hasHiddenDescendants
            ? '<span class="ftree-hidden-chip ftree-hidden-chip-above" title="Още ' + (opts.hiddenDescendantsCount || '') + ' скрити — отвори дървото на този човек" aria-hidden="true"><i>▴</i><b>' + (opts.hiddenDescendantsCount || '') + '</b></span>' : '';
        // Always set branch tooltip when the card has either hidden direction
        // (or is an ex-spouse, original behaviour). The same data attribute
        // wires CSS-driven hover bubble.
        if (!branchTooltip && (opts.hasHiddenAncestors || opts.hasHiddenDescendants)) {
            var firstName2 = person.firstName || (person.name || '').split(' ')[0] || 'this person';
            branchTooltip = 'data-branch-tooltip="Click to view the family branch of ' + escHtml(firstName2) + '" ';
        }
        return ''
            + '<div class="' + classes.join(' ') + '" data-person="' + escHtml(person.id) + '" '
            +      (coupleType ? 'data-couple-type="' + escHtml(coupleType) + '" ' : '')
            +      branchTooltip
            +      'onclick="paTreeFocusPerson(\'' + escHtml(person.id) + '\', event)">'
            +   chipAbove
            +   '<div class="ftree-avatar">'
            +     avatarHtml
            +     '<span class="ftree-life-dot ' + lifeDotCls + '"></span>'
            +   '</div>'
            +   '<div class="ftree-info">'
            +     '<div class="ftree-name"><span class="ftree-name-text">' + escHtml(person.name || '') + '</span></div>'
            +     (role ? '<div class="ftree-role">' + escHtml(role) + '</div>' : '')
            +     (yearStr ? '<div class="ftree-meta">' + yearStr + '</div>' : '')
            +   '</div>'
            +   '<button class="ftree-add" type="button" '
            +           'aria-label="Add relatives for ' + escHtml(person.name || '') + '">+</button>'
            +   '<button class="ftree-card-menu" type="button" '
            +           'onclick="event.stopPropagation();window.paTreeCardMenu(this,\'' + escHtml(person.id) + '\')" '
            +           'aria-label="Options" title="Options">'
            +     '<span></span><span></span><span></span>'
            +   '</button>'
            +   chipBelow
            + '</div>';
    }

    // ── ⋯ меню на дървесна карта (Violetka 2026-08-11, пакет „действия
    // на възела"): Отвори записа / Редактирай връзката. Кликът върху
    // самата карта прави котва (както досега). Универсалният dropdown
    // канон: fixed пад, append към body (платното е трансформирано —
    // absolute вътре би се мащабирал/изрязал).
    window.paTreeCardMenu = function (trigger, personId) {
        var existing = document.getElementById('ftreeCardDd');
        var wasFor = existing && existing.getAttribute('data-for');
        if (existing) existing.remove();
        if (wasFor === personId) return;   // повторен клик = затваряне
        var dd = document.createElement('div');
        dd.id = 'ftreeCardDd';
        dd.className = 'ftree-card-dd';
        dd.setAttribute('data-for', personId);
        var esc = function (x) { return String(x).replace(/'/g, "\\'"); };
        dd.innerHTML = ''
            + '<div class="fr-dropdown-item" onclick="event.stopPropagation();location.href=\'record.html?id=' + encodeURIComponent(personId) + '\'">'
            +   '<span class="fr-dropdown-item-text">Open Record</span>'
            +   '<div class="fr-dropdown-item-circle"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg></div>'
            + '</div>'
            + '<div class="fr-dropdown-item" onclick="event.stopPropagation();location.href=\'record.html?id=' + encodeURIComponent(personId) + '#fr\'">'
            +   '<span class="fr-dropdown-item-text">Edit Relationship</span>'
            +   '<div class="fr-dropdown-item-circle"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></div>'
            + '</div>';
        document.body.appendChild(dd);
        var r = trigger.getBoundingClientRect();
        var dw = dd.offsetWidth || 200;
        var left = Math.min(Math.max(10, r.right - dw), window.innerWidth - dw - 10);
        dd.style.left = left + 'px';
        dd.style.top = (r.bottom + 8) + 'px';
        var close = function () {
            dd.remove();
            document.removeEventListener('click', onDoc, true);
            document.removeEventListener('keydown', onKey, true);
            window.removeEventListener('scroll', close, true);
        };
        var onDoc = function (e) { if (!dd.contains(e.target) && e.target !== trigger) close(); };
        var onKey = function (e) { if (e.key === 'Escape') close(); };
        setTimeout(function () {
            document.addEventListener('click', onDoc, true);
            document.addEventListener('keydown', onKey, true);
            window.addEventListener('scroll', close, true);
        }, 0);
        try { if (window.PA && PA.translatePage && PA.lang && PA.lang() !== 'en') PA.translatePage(); } catch (e) {}
    };

    // ────────────────────────────────────────────────────────────
    // Renderer — emits row-based layout into a mount container
    // ────────────────────────────────────────────────────────────
    // ────────────────────────────────────────────────────────────
    // Placeholder card — canonical "Add X" empty slot.
    // Used when generations are expanded but a parent/grandparent is not
    // yet recorded in peopleStore. Same outer shape + glass styling as a
    // regular .ftree-card so connection lines + positioning work
    // identically; differentiated visually by .ftree-card-add-placeholder.
    // Click → opens the canonical F&R Add flow (TBD wiring) so the user
    // can fill the slot. Violetka 2026-05-19: "ако избера да виждам 3
    // поколения ми се появяват празни карти за лесно попълване".
    // ────────────────────────────────────────────────────────────
    function buildPlaceholderCard(role, parentId, idSeed) {
        // Two-line label (Violetka 2026-08-10): the VERB on the first line,
        // the role beneath — in both languages ("Add" / "Добави" translates
        // as its own text node via the dictionary).
        var label = '<span class="ftree-add-verb">Add</span><span class="ftree-add-role">' + escHtml(role) + '</span>';
        // Canonical 2-circle empty-avatar pattern (Violetka 2026-05-22):
        // outer 80×80 at rgba(255,255,255,0.33) + inner 40×40 solid white
        // that GROWS to 60×60 on hover + plus 20×20 opacity 0.16 → 1 on hover.
        // Same pattern as .lsc-avatar-add-state in profile-edit avatars.
        return ''
            + '<div class="ftree-card ftree-card-add-placeholder" '
            +      'data-add-relation="' + escHtml(role) + '" '
            +      'data-parent-id="' + escHtml(parentId || '') + '" '
            +      'data-placeholder-id="' + escHtml(idSeed) + '" '
            +      'onclick="event.stopPropagation();if(window.paTreeAddRelative)window.paTreeAddRelative(this);">'
            +   '<div class="ftree-avatar ftree-add-placeholder-avatar">'
            +     '<span class="ftree-add-placeholder-inner" aria-hidden="true"></span>'
            +     '<svg class="ftree-add-placeholder-plus" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">'
            +       '<path d="M10 5 L10 15 M5 10 L15 10"/>'
            +     '</svg>'
            +   '</div>'
            +   '<div class="ftree-info">'
            +     '<div class="ftree-add-placeholder-label">' + label + '</div>'
            +   '</div>'
            + '</div>';
    }

    // Compute grandparent-level role labels relative to the anchor.
    // gen=0 → parent ("Father"/"Mother")
    // gen=1 → grandparent ("Grandfather"/"Grandmother")
    // gen=2 → great-grandparent ("Great-Grandfather"/"Great-Grandmother")
    // gen=3+ → "2× Great-Grandfather"
    function ancestorRoleLabel(gen, isFemale) {
        if (gen === 0) return isFemale ? 'Mother' : 'Father';
        var role = isFemale ? 'Grandmother' : 'Grandfather';
        if (gen === 1) return role;
        if (gen === 2) return 'Great-' + role;
        return (gen - 1) + '× Great-' + role;
    }

    function paRenderTree(layout, container) {
        if (!layout || !container) return;
        var anchorId = layout.anchor.id;
        var html = '';

        // Build the set of person IDs ALREADY rendered in this tree so we
        // can detect "hidden relatives" (people that exist in peopleStore
        // but aren't in the current view because of depthUp/depthDown
        // limits, or because they're on a different branch). Used to
        // decide whether each card gets a MyHeritage-style indicator chip.
        var renderedIds = {};
        renderedIds[anchorId] = true;
        (layout.descendants || []).forEach(function (gen) {
            (gen || []).forEach(function (p) { renderedIds[p.id] = true; });
        });
        (layout.ancestors || []).forEach(function (gen) {
            (gen || []).forEach(function (p) { renderedIds[p.id] = true; });
        });
        (layout.spouses || []).forEach(function (s) { renderedIds[s.person.id] = true; });
        (layout.exSpouses || []).forEach(function (s) { renderedIds[s.person.id] = true; });
        (layout.siblings || []).forEach(function (p) { renderedIds[p.id] = true; });
        (layout.inLaws || []).forEach(function (il) { renderedIds[il.person.id] = true; });
        (layout.descendantSpouses || []).forEach(function (ds) { renderedIds[ds.person.id] = true; });

        // For a given person, return {hiddenAncestors, hiddenDescendants}.
        // Hidden ancestor = person has a parent edge to someone NOT rendered.
        // Hidden descendant = person has a child edge to someone NOT rendered.
        // Skip the anchor itself — its hidden relatives ARE the layout limit,
        // which is communicated via the Generations selector, not a chip.
        function hiddenFlagsFor(personId) {
            // COUNTS, not booleans (Violetka 2026-08-10 branch-chip redesign
            // per Ancestry/MyHeritage practice: directional chip + how many).
            // Numbers stay truthy so the has* flags keep working.
            if (personId === anchorId) return { up: 0, down: 0 };
            var p = peopleById(personId);
            if (!p) return { up: 0, down: 0 };
            var rels = p.relationships || [];
            var up = 0, down = 0, counted = {};
            for (var i = 0; i < rels.length; i++) {
                var r = rels[i];
                if (!r || !r.toId) continue;
                if (renderedIds[r.toId] || counted[r.toId]) continue;   // shown / already counted
                var other = peopleById(r.toId);
                if (!other || other._isNew) continue;
                if (isParentType(r.type))      { up++;   counted[r.toId] = true; }
                else if (isChildType(r.type))  { down++; counted[r.toId] = true; }
            }
            return { up: up, down: down };
        }
        // Helper that wraps buildCardHtml to inject the hidden-relative flags.
        // Canopy direction note (locked): in our metaphor TOP = descendants,
        // BOTTOM = ancestors. So a card's hidden PARENTS chip goes BELOW the
        // card (toward the parent direction); hidden CHILDREN chip goes ABOVE.
        function buildCardWithChips(p, role, opts) {
            opts = opts || {};
            var flags = hiddenFlagsFor(p.id);
            opts.hasHiddenAncestors = flags.up > 0;
            opts.hasHiddenDescendants = flags.down > 0;
            opts.hiddenAncestorsCount = flags.up;
            opts.hiddenDescendantsCount = flags.down;
            return buildCardHtml(p, role, opts);
        }

        // TREE METAPHOR direction (Violetka 2026-05-18 LOCKED):
        //   TOP    = branches → descendants (children, grandchildren, great-grandchildren)
        //   CENTER = anchor row (anchor + spouses + siblings)
        //   BOTTOM = roots → ancestors (parents, grandparents, great-grandparents)
        // The golden-tree.png background literally has branches at the top
        // and roots at the bottom — this layout matches the natural tree
        // visual so cards on the canopy = descendants, cards by the roots = ancestors.

        // ── Branches: deepest descendant generation first (highest up the canopy) ──
        // descendants[] is children-first, so iterate in REVERSE: great-grandchildren
        // render at the very top, then grandchildren, then children just above anchor.
        // Violetka 2026-05-22: descendantSpouses (partners of anchor's children +
        // deeper) render INLINE next to their partner — so grandchildren can
        // visually connect to BOTH parents.
        for (var di = layout.descendants.length - 1; di >= 0; di--) {
            var rowGen = di;
            var rowCards = '';
            layout.descendants[di].forEach(function (p) {
                rowCards += buildCardWithChips(p, shortRoleForCard(p, anchorId));
                // Inject descendant-spouses immediately after their partner
                (layout.descendantSpouses || []).forEach(function (ds) {
                    if (ds.genIdx === rowGen && ds.throughDescId === p.id) {
                        rowCards += buildCardWithChips(ds.person,
                            shortRoleForCard(ds.person, anchorId),
                            { coupleType: ds.isEx ? 'ex' : 'current' });
                    }
                });
            });
            var descLabel = di === 0 ? 'children' : (di === 1 ? 'grandchildren' : 'great-grandchildren-' + di);
            html += '<div class="ftree-row ftree-row-' + descLabel + '">' + rowCards + '</div>';
        }

        // ── Anchor row: [LEFT FLANK: ex-spouses + current spouses] [ANCHOR] [RIGHT FLANK: siblings]
        // 3-column grid: anchor card always sits at canvas centerX regardless of
        // how many spouses/siblings exist. Left flank flows right→left from anchor,
        // right flank flows left→right. Violetka 2026-05-19: "тя трябва да е в
        // средата, братя и сестри в дясно" (anchor in middle, siblings to right).
        // Each card gets data-couple-type for the SVG line renderer:
        //   data-couple-type="ex"      → dashed line to anchor
        //   data-couple-type="current" → solid line to anchor
        var leftFlankParts = [];
        layout.exSpouses.forEach(function (s) {
            leftFlankParts.push(buildCardWithChips(s.person, shortRoleForCard(s.person, anchorId), { coupleType: 'ex' }));
        });
        layout.spouses.forEach(function (s) {
            leftFlankParts.push(buildCardWithChips(s.person, shortRoleForCard(s.person, anchorId), { coupleType: 'current' }));
        });
        var rightFlankParts = [];
        layout.siblings.forEach(function (sib) {
            rightFlankParts.push(buildCardWithChips(sib, shortRoleForCard(sib, anchorId), { coupleType: 'sibling' }));
        });
        // Anchor card — show "Plan Owner" role label when the anchor IS
        // the Plan Owner (their own card on their own tree). Adds real
        // information ("this is me, the Plan Owner") instead of the noisy
        // "Me" suffix we removed previously. Violetka 2026-05-21: "this
        // is you - lipsva tuk". Other anchors (when re-centered on a
        // relative) keep an empty role since their identity is the focal.
        var anchorRoleLabel = '';
        var anchorPersonData = (typeof peopleById === 'function') ? peopleById(layout.anchor.id) : null;
        if (anchorPersonData && (anchorPersonData.role === 'Plan Owner' || anchorPersonData.roleLayer1 === 'Plan Owner')) {
            anchorRoleLabel = 'PlanOwner';
        }
        var anchorCardHtml = buildCardHtml(layout.anchor, anchorRoleLabel, { isAnchor: true });
        html += '<div class="ftree-row ftree-row-anchor">'
              +   '<div class="ftree-anchor-left-flank">' + leftFlankParts.join('') + '</div>'
              +   '<div class="ftree-anchor-center">' + anchorCardHtml + '</div>'
              +   '<div class="ftree-anchor-right-flank">' + rightFlankParts.join('') + '</div>'
              + '</div>';

        // ── Roots: parents row → grandparents → great-grandparents ──
        // ONLY the anchor's OWN blood ancestors. In-laws are NOT shown.
        // Each generation walks from the previous gen's people upward to
        // their bio parents. Missing slots get canonical "Add X"
        // placeholder cards so the user can fill the tree by clicking.
        // Violetka 2026-05-19: "ако избера да виждам 3 поколения ми се
        // появяват празни карти за лесно попълване".
        //
        // Pet anchors: skip human-style genealogy entirely. A pet doesn't
        // have a Father/Mother record to fill in — the tree should just
        // show the pet card with its guardians on the spouse/sibling row
        // (handled by Layout 1). Violetka anchor audit 2026-05-20.
        var anchorIsPet = (layout.anchor.categories || []).indexOf('pet') !== -1;
        var desiredDepthUp = anchorIsPet ? 0
            : ((typeof window.__paTreeGens === 'number' && window.__paTreeGens > 0)
                ? window.__paTreeGens : (layout.ancestors.length || 1));
        // Extended family ON implies showing the generation that CONNECTS
        // the uncles — silently doing nothing at GEN 1 read as a broken
        // toggle (Violetka 2026-08-10: "не работи филтърът — Adam не се
        // показва"). Raise the effective depth to the grandparents row.
        if (window.__paTreeShowExtended && !anchorIsPet && desiredDepthUp < 2) desiredDepthUp = 2;
        var prevGen = [{ person: layout.anchor, isPlaceholder: false, isStepBranch: false }];
        for (var g = 0; g < desiredDepthUp; g++) {
            var thisGen = [];
            prevGen.forEach(function (entry) {
                // Placeholder-ите НЕ раждат placeholder-и (Violetka 2026-08-11:
                // "не може да се добавя поколение, за което не е добавен
                // предишното — не ги показвай"). Add картата спира на първото
                // липсващо звено в клона; следващото поколение се появява чак
                // когато това звено стане реален запис. (Отменя 2026-05-19
                // веригата от празни карти — тя заливаше платното с редове
                // "Добави прапрапрадядо".)
                if (entry.isPlaceholder) return;
                // Step branches (step-parent introduced at g=0) don't
                // propagate up — their parents are NOT the anchor's
                // grandparents in genealogy terms.
                if (entry.isStepBranch) return;
                var p = entry.person;
                var rels = (p.relationships || []);
                var bioParentRels = rels.filter(function (r) {
                    return r && String(r.type).toLowerCase() === 'parent';
                });
                var father = null, mother = null;
                bioParentRels.forEach(function (r) {
                    var par = peopleById(r.toId);
                    if (!par) return;
                    var fem = par.gender === 'female' || /female/i.test(par.gender || '');
                    if (fem) mother = par;
                    else father = par;
                });
                // DRAFTS NEVER RENDER (Violetka 2026-08-10: "ако е създаден
                // рекърд — защо няма задължителните неща" — an abandoned
                // _isNew stub from an unclosed Add form was rendering as a
                // real nameless card with a green dot). A draft counts as
                // MISSING → the Add placeholder stays.
                if (father && father._isNew) father = null;
                if (mother && mother._isNew) mother = null;
                if (father) thisGen.push({ person: father, isPlaceholder: false, isStepBranch: false });
                else thisGen.push({ isPlaceholder: true, role: ancestorRoleLabel(g, false), parentId: p.id });
                if (mother) thisGen.push({ person: mother, isPlaceholder: false, isStepBranch: false });
                else thisGen.push({ isPlaceholder: true, role: ancestorRoleLabel(g, true), parentId: p.id });
                // At gen 0 (immediate parents of anchor) also include
                // step/adopted/foster parents on the same row — they're
                // socially co-parents even though they don't extend up
                // the blood line. Violetka 2026-05-19: "степ фадар й е
                // на линията на майка й" (Emma's stepfather John on the
                // same row as her bio parents).
                if (g === 0) {
                    rels.forEach(function (r) {
                        if (!r || !r.type) return;
                        var t = String(r.type).toLowerCase();
                        if (t === 'step-parent' || t === 'adoptive-parent' || t === 'adopted-parent' || t === 'foster-parent') {
                            var par = peopleById(r.toId);
                            if (par) thisGen.push({ person: par, isPlaceholder: false, isStepBranch: true });
                        }
                    });
                }
            });
            // AUNTS / UNCLES on the canvas (Violetka 2026-08-10: "поправи го
            // и то навсякъде") — each real parent's siblings render on the
            // parents row, genogram-style: they hang from the grandparents'
            // bar, which the grandparent fork picks up automatically for
            // every RENDERED child (dashed when adopted — Adam). Oldest
            // first. isStepBranch:true stops their own upward expansion so
            // the shared grandparents don't render twice.
            // Gated by the "Extended family" toggle in Filter & view
            // (Violetka 2026-08-10) — default OFF keeps the direct line
            // clean; ON reveals the parents' siblings, MyHeritage-style.
            // Requires the GRANDPARENTS generation on canvas (depthUp ≥ 2):
            // an uncle hangs from his parents' bar — without it he'd float
            // lineless, which reads as broken (the pedigree lesson).
            if (g === 0 && window.__paTreeShowExtended && desiredDepthUp >= 2) {
                var rowIds = {};
                thisGen.forEach(function (e) { if (e.person) rowIds[e.person.id] = true; });
                var uncles = [];
                thisGen.slice().forEach(function (e) {
                    if (!e.person || e.isStepBranch) return;
                    var par = e.person;
                    var parParentIds = (par.relationships || []).filter(function (r) { return r && /^(parent|adoptive-parent|adopted-parent)$/i.test(String(r.type)); }).map(function (r) { return r.toId; });
                    (window.peopleStore || []).forEach(function (cand) {
                        if (!cand || cand.id === anchorId || rowIds[cand.id]) return;
                        var sib = (par.relationships || []).some(function (r) { return r && r.toId === cand.id && /sibling/i.test(String(r.type)); })
                               || (cand.relationships || []).some(function (r) { return r && r.toId === par.id && /sibling/i.test(String(r.type)); });
                        if (!sib) {
                            var candParIds = (cand.relationships || []).filter(function (r) { return r && /^(parent|adoptive-parent|adopted-parent)$/i.test(String(r.type)); }).map(function (r) { return r.toId; });
                            sib = candParIds.some(function (id) { return parParentIds.indexOf(id) !== -1; });
                        }
                        if (sib) { rowIds[cand.id] = true; uncles.push(cand); }
                    });
                });
                uncles.sort(function (a, b) {
                    var da = a && a.dob ? String(a.dob) : '9999';
                    var db = b && b.dob ? String(b.dob) : '9999';
                    return da < db ? -1 : da > db ? 1 : 0;
                }).forEach(function (u) {
                    thisGen.push({ person: u, isPlaceholder: false, isStepBranch: true });
                });
            }
            if (!thisGen.length) break;  // nothing to render at this depth
            var label = g === 0 ? 'parents' : (g === 1 ? 'grandparents' : 'great-grandparents-' + g);
            var cards = thisGen.map(function (entry, i) {
                if (entry.isPlaceholder) {
                    return buildPlaceholderCard(entry.role, entry.parentId, label + '-' + i);
                }
                return buildCardWithChips(entry.person, shortRoleForCard(entry.person, anchorId));
            }).join('');
            html += '<div class="ftree-row ftree-row-' + label + '">' + cards + '</div>';
            prevGen = thisGen;
        }

        container.innerHTML = html;
    }

    // ────────────────────────────────────────────────────────────
    // PHASE 3 — Connection lines (SVG)
    // ────────────────────────────────────────────────────────────
    // Draws into the existing <svg id="ftreeLines"> overlay inside .ftree-canvas.
    // Three line types:
    //   1. COUPLE   — horizontal line between anchor and each spouse.
    //                 Solid for current marriages, dashed for ex-marriages.
    //   2. PARENTS-TO-CHILDREN  — vertical line from the midpoint of a couple
    //                              down to the children sibling bar.
    //   3. SIBLING BRACKET      — horizontal line connecting children of the
    //                              same couple, with short verticals to each child.
    // Layout uses the existing .ftree-row flex order (which now puts ex-spouses
    // before current spouses before anchor) so positions read directly from DOM.
    // ────────────────────────────────────────────────────────────
    // PHASE 3 — Connection lines
    // ────────────────────────────────────────────────────────────
    // Violetka 2026-05-18 — incremental rebuild. First pattern in:
    //
    //   EX-SPOUSE PASS-UNDER LINE
    //   When an ex-spouse sits on the same row as the anchor with the current
    //   spouse positioned between them, the former-marriage line must visually
    //   "pass under" the current spouse's card. Pattern:
    //     • horizontal DASHED line at a level below the cards' visual mid-
    //       baseline, from the anchor's near edge toward the in-between card
    //     • short vertical TICK just outside the in-between card's right edge
    //     • GAP across the in-between card's width (line hidden as if behind)
    //     • short vertical TICK just outside the in-between card's left edge
    //     • horizontal DASHED line continuing to the ex-spouse's near edge
    //   The ticks read as little "doorways" where the line dips behind the card.
    function paRenderTreeLines(layout) {
        var svg = document.getElementById('ftreeLines');
        if (!svg) return;
        var canvas = document.getElementById('ftreeCanvas');
        if (!canvas) { svg.innerHTML = ''; return; }
        var canvasRect = canvas.getBoundingClientRect();
        svg.setAttribute('width', canvasRect.width);
        svg.setAttribute('height', canvasRect.height);
        svg.setAttribute('viewBox', '0 0 ' + canvasRect.width + ' ' + canvasRect.height);
        // Override the CSS rule .ftree-lines { pointer-events: none } via inline
        // style. With pointer-events:none on the parent SVG, Chromium / Safari
        // refuse to do hit testing on children even when each path has its own
        // pointer-events:stroke. Setting it to "auto" here lets hit-pads catch
        // hover; paint paths keep pointer-events:none so they never intercept.
        // The SVG element itself has NO paint (no background, no fill), so
        // setting pointer-events:auto on it doesn't capture random clicks —
        // events fall through to whatever's underneath unless they actually
        // land on a child stroke.
        svg.style.pointerEvents = 'auto';
        svg.innerHTML = '';

        if (!layout || !layout.anchor) return;

        var SVG_NS = 'http://www.w3.org/2000/svg';
        var STROKE = '#FFFFFF';  // Violetka 2026-05-18: "лините да са бели"
        var STROKE_W = 2;        // Violetka 2026-05-19: 1.5 → 2 за по-добра видимост
                                  // върху busy golden-tree background; "къде са линиите".
        // Three distinct line patterns (Violetka 2026-05-20 — professional
        // genealogy conventions, definitive):
        //   SOLID  = blood / currently active bond   (bio parent↔child, current marriage)
        //   DOTTED = legal-only family bond          (adopted, step, foster)
        //   DASHED = former / dissolved bond         (divorced spouse)
        var DASH   = '6 6';     // long dashes for former marriage
        var STEP_DASH = '12 5';
        var DOTTED = '0 8';     // zero-length dashes + round linecap → round dots

        // Fork registry — maps forkId → [personIds]. Hovering any path
        // tagged with data-fork=X lights up every card in forkPersons[X]
        // + every path with the same data-fork. Exposed on window so the
        // module-level applyHover handler (installFtreeLineHover) can
        // resolve the partner that isn't in any linkFrom/linkTo attribute.
        // Violetka 2026-05-21: "ako kogato e wyrhu wryzkata kum decata
        // da swetat i 5te".
        var forkPersons = {};
        window.__paFTreeForkPersons = forkPersons;

        function rectOf(personId) {
            var el = canvas.querySelector('[data-person="' + personId + '"]');
            if (!el) return null;
            var r = el.getBoundingClientRect();
            return {
                left:   r.left   - canvasRect.left,
                right:  r.right  - canvasRect.left,
                top:    r.top    - canvasRect.top,
                bottom: r.bottom - canvasRect.top,
                cx:     (r.left + r.right) / 2  - canvasRect.left,
                cy:     (r.top + r.bottom) / 2  - canvasRect.top
            };
        }
        // Core path emitter — hit-pad + visible paint with hover wiring.
        // Used by addLine (straight 2-point lines) and addCornerPath (curved
        // multi-segment paths with rounded Q corners).
        function addPath(d, opts) {
            opts = opts || {};
            // ── Invisible hit-pad ── transparent stroke around the visible
            // path so a 1.5 px line is reliably hoverable.
            if (opts.linkFrom && opts.linkTo) {
                var hit = document.createElementNS(SVG_NS, 'path');
                hit.setAttribute('d', d);
                hit.setAttribute('stroke', 'transparent');
                hit.setAttribute('stroke-width', 10);
                hit.setAttribute('stroke-linecap', 'butt');
                hit.setAttribute('stroke-linejoin', 'round');
                hit.setAttribute('fill', 'none');
                hit.setAttribute('data-link-from', opts.linkFrom);
                hit.setAttribute('data-link-to',   opts.linkTo);
                if (opts.linkType) hit.setAttribute('data-link-type', opts.linkType);
                if (opts.kind)     hit.setAttribute('data-kind', opts.kind);
                if (opts.forkId)   hit.setAttribute('data-fork', opts.forkId);
                hit.setAttribute('data-link-role', 'hit');
                hit.style.pointerEvents = 'stroke';
                hit.style.cursor = 'pointer';
                (function (hitEl, svgEl, canvasEl, from, to, forkId) {
                    // Two-way legend sync (2026-08-06): hovering a LINE also
                    // lights the matching legend row (when the legend is open).
                    var KIND_TO_LEGEND = { 'descent-bio': 'bio', 'descent-adopted': 'adopted', 'descent-foster': 'foster',
                                           'partner-current': 'partner-current', 'partner-informal': 'partner-informal',
                                           'separated': 'separated', 'divorced': 'divorced' };
                    function lightLegend(kinds, on) {
                        kinds.forEach(function (k) {
                            var key = KIND_TO_LEGEND[k]; if (!key) return;
                            var row = document.querySelector('.ftree-legend-item[data-legend="' + key + '"]');
                            if (row) row.classList.toggle('is-hot', on);
                        });
                    }
                    function toggle(on) {
                        // Fork-aware: if this path belongs to a registered
                        // couple→children fork, highlight ALL paths + ALL
                        // persons in the fork (both parents + all kids).
                        if (forkId && forkPersons[forkId]) {
                            var fkKinds = [];
                            svgEl.querySelectorAll('[data-fork="' + forkId + '"][data-link-role="paint"]').forEach(function (p) {
                                p.classList.toggle('ftree-link-hot', on);
                                var k = p.getAttribute('data-kind'); if (k && fkKinds.indexOf(k) === -1) fkKinds.push(k);
                            });
                            lightLegend(fkKinds, on);
                            forkPersons[forkId].forEach(function (pid) {
                                var c = canvasEl.querySelector('[data-person="' + pid + '"]');
                                if (c) c.classList.toggle('ftree-card-hot', on);
                            });
                            return;
                        }
                        // Fallback: per-edge highlight (used by marriage line,
                        // ex-marriage line, etc. — not part of a fork).
                        var sel = '[data-link-from="' + from + '"][data-link-to="' + to + '"][data-link-role="paint"]';
                        var edgeKinds = [];
                        svgEl.querySelectorAll(sel).forEach(function (p) {
                            p.classList.toggle('ftree-link-hot', on);
                            var k = p.getAttribute('data-kind'); if (k && edgeKinds.indexOf(k) === -1) edgeKinds.push(k);
                        });
                        lightLegend(edgeKinds, on);
                        [from, to].forEach(function (pid) {
                            var card = canvasEl.querySelector('[data-person="' + pid + '"]');
                            if (card) card.classList.toggle('ftree-card-hot', on);
                        });
                    }
                    hitEl.addEventListener('mouseenter', function () { toggle(true); });
                    hitEl.addEventListener('mouseleave', function () { toggle(false); });
                })(hit, svg, canvas, opts.linkFrom, opts.linkTo, opts.forkId);
                svg.appendChild(hit);
            }
            // ── Visible stroke ──
            var path = document.createElementNS(SVG_NS, 'path');
            path.setAttribute('d', d);
            path.setAttribute('stroke', opts.stroke || STROKE);
            path.setAttribute('stroke-width', opts.strokeWidth || STROKE_W);
            path.setAttribute('stroke-linecap', 'round');
            path.setAttribute('stroke-linejoin', 'round');
            path.setAttribute('fill', 'none');
            path.setAttribute('vector-effect', 'non-scaling-stroke');
            if (opts.dashed)      path.setAttribute('stroke-dasharray', DASH);
            else if (opts.dotted) path.setAttribute('stroke-dasharray', DOTTED);
            else if (opts.step)   path.setAttribute('stroke-dasharray', STEP_DASH);
            if (opts.linkFrom) path.setAttribute('data-link-from', opts.linkFrom);
            if (opts.linkTo)   path.setAttribute('data-link-to',   opts.linkTo);
            if (opts.linkType) path.setAttribute('data-link-type', opts.linkType);
            if (opts.kind)     path.setAttribute('data-kind', opts.kind);
            if (opts.forkId)   path.setAttribute('data-fork', opts.forkId);
            path.setAttribute('data-link-role', 'paint');
            path.style.pointerEvents = 'none';
            svg.appendChild(path);
            return path;
        }
        function addLine(x1, y1, x2, y2, opts) {
            return addPath('M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2, opts);
        }
        // Build path data for a one-child fork: vertical from marriage midpoint
        // → rounded corner → horizontal sibling-bar leg → rounded corner →
        // vertical stub down to the child's bottom edge. Violetka 2026-05-18:
        // "тези линии да са по-обли". Corner radius defaults to 8 px and
        // clamps so we never overshoot a short segment.
        function buildForkPathD(midX, yMarriage, childCx, childBottom, ySiblingBar, R) {
            var radius = (typeof R === 'number') ? R : 8;
            // Collapse near-vertical paths to a straight line. Anything within
            // 2× the corner radius can't fit two real Q-curves anyway — the
            // result is a wonky zigzag of 1 px offsets. Violetka 2026-05-18:
            // "линията сякаш е сцепена презуме — оправи я да е права." So
            // treat anything closer than the radius itself as one straight line.
            var horzDist = Math.abs(childCx - midX);
            if (horzDist < radius) {
                var x = (midX + childCx) / 2;
                return 'M ' + x + ' ' + yMarriage + ' L ' + x + ' ' + childBottom;
            }
            var vertDirMar   = (ySiblingBar > yMarriage) ? 1 : -1;
            var horzDir      = (childCx > midX) ? 1 : -1;
            var vertDirChild = (childBottom > ySiblingBar) ? 1 : -1;
            var vertDistMar  = Math.abs(yMarriage - ySiblingBar);
            var vertDistChld = Math.abs(childBottom - ySiblingBar);
            var rEff = Math.min(radius, horzDist / 2, vertDistMar / 2, vertDistChld / 2);
            return 'M ' + midX + ' ' + yMarriage
                + ' L ' + midX + ' ' + (ySiblingBar - vertDirMar * rEff)
                + ' Q ' + midX + ' ' + ySiblingBar + ' ' + (midX + horzDir * rEff) + ' ' + ySiblingBar
                + ' L ' + (childCx - horzDir * rEff) + ' ' + ySiblingBar
                + ' Q ' + childCx + ' ' + ySiblingBar + ' ' + childCx + ' ' + (ySiblingBar + vertDirChild * rEff)
                + ' L ' + childCx + ' ' + childBottom;
        }
        function addCornerPath(d, opts) { return addPath(d, opts); }

        // ────────────────────────────────────────────────────────────
        // McGoldrick line semantics (Violetka 2026-05-21, research-backed):
        //   • child + child   → solid (biological descent)
        //   • adopted-child   → dashed (legal adoption, full inheritance)
        //   • foster-child    → dotted (temporary legal guardianship)
        //   • step-child      → NO LINE (Violetka 2026-08-06, genogram
        //                       standard: neither blood nor legal descent —
        //                       the bond shows through the partnership line
        //                       of the connecting parent; the card stays).
        //   • in-law-*        → NO LINE (same rule)
        //   • mixed cases     → use the strongest non-bio marker present
        // Reference: McGoldrick–Gerson genogram standard (1985+), the
        // clinical convention recognized by genealogists worldwide.
        // ────────────────────────────────────────────────────────────
        function determineChildBondStyle(typeA, typeB) {
            if (typeA === 'step-child' || typeB === 'step-child') return 'none';
            if (String(typeA).indexOf('in-law') === 0 || String(typeB).indexOf('in-law') === 0) return 'none';
            if (typeA === 'foster-child' || typeB === 'foster-child') return 'dotted';
            if (typeA === 'adopted-child' || typeB === 'adopted-child') return 'dashed';
            if (typeA === 'child' && typeB === 'child') return 'solid';
            return 'solid';
        }
        function kindOfChildStyle(style, fallbackDashed) {
            if (style === 'dashed') return 'adopted';
            if (style === 'dotted') return 'foster';
            if (style === 'solid') return 'bio';
            return fallbackDashed ? 'adopted' : 'bio';
        }
        // Status marks on a partnership line (genogram): ONE slash = separated,
        // TWO slashes = divorced/dissolved. Drawn at (cx, cy) on the line.
        function addStatusSlashes(cx, cy, count, kind) {
            // Proportional to the 2px line (Violetka 2026-08-06): 9px tall,
            // tight spacing — a mark ON the line, not a badge over it.
            for (var i = 0; i < count; i++) {
                var off = (i - (count - 1) / 2) * 6;
                addPath('M ' + (cx + off - 2.5) + ' ' + (cy + 4.5) + ' L ' + (cx + off + 2.5) + ' ' + (cy - 4.5),
                    { kind: kind, linkType: 'status-mark' });
            }
        }

        // ────────────────────────────────────────────────────────────
        // Unified couple→children fork (Violetka 2026-05-20, definitive):
        //   • Trunk: ONE straight vertical line from marriage midpoint
        //     to sibling-bar Y
        //   • Bar: ONE straight horizontal line spanning all children's cx
        //   • Stubs: ONE straight vertical line per child from bar to card
        //   • Rounded corners ONLY at the trunk→bar junction (T or L)
        //     — never per-child Q curves stacking on the trunk top.
        // "Лудете са си прави да са прави - където се алага да има
        //  угъл просто да е раудед" (lines that should be straight
        //  must be straight; corners that must exist must be rounded).
        // ────────────────────────────────────────────────────────────
        function drawUnifiedFork(midX, yMarriage, parentRowTop, childrenWithRects, linkFromId, linkType, isDashed, partnerId) {
            if (!childrenWithRects.length) return;
            var radius = 8;
            var childrenBottom = Math.max.apply(null, childrenWithRects.map(function (c) { return c.rect.bottom; }));
            var ySiblingBar = (childrenBottom + parentRowTop) / 2;

            // Register this fork so hover highlights BOTH parents + ALL
            // children when the cursor enters any path in the structure.
            var forkPartners = partnerId ? [linkFromId, partnerId] : [linkFromId];
            var forkId = 'fork-' + forkPartners.slice().sort().join('-');
            var allPersons = forkPartners.concat(childrenWithRects.map(function (c) { return c.id; }));
            forkPersons[forkId] = allPersons;

            // Single child: use existing fork builder (collapses to a
            // straight line when child is directly above the midpoint).
            // Per-child style (solid/dashed/dotted) overrides isDashed
            // when child.style is provided.
            // Genogram rule (2026-08-06): children with style 'none' (step,
            // in-law) get NO descent line — the card stays, only the line
            // goes. They are excluded from the fork geometry entirely.
            var lined = childrenWithRects.filter(function (c) { return c.style !== 'none'; });
            if (!lined.length) return;
            if (lined.length === 1) {
                var only = lined[0];
                var d0 = buildForkPathD(midX, yMarriage, only.rect.cx, only.rect.bottom, ySiblingBar, radius);
                addCornerPath(d0, {
                    linkFrom: linkFromId,
                    linkTo:   only.id,
                    linkType: linkType,
                    forkId:   forkId,
                    kind:     'descent-' + kindOfChildStyle(only.style, isDashed),
                    dashed:   only.style ? only.style === 'dashed' : !!isDashed,
                    dotted:   only.style === 'dotted'
                });
                return;
            }

            // Multi-child: unified trunk + bar + stubs
            var sorted  = lined.slice().sort(function (a, b) { return a.rect.cx - b.rect.cx; });
            var minCx   = sorted[0].rect.cx;
            var maxCx   = sorted[sorted.length - 1].rect.cx;
            var leftEnd  = Math.min(minCx, midX);
            var rightEnd = Math.max(maxCx, midX);
            var trunkEnd = ySiblingBar + radius;
            var trunkInside = midX > leftEnd + 1 && midX < rightEnd - 1;

            if (trunkInside) {
                var dLeft = 'M ' + midX + ' ' + yMarriage
                          + ' L ' + midX + ' ' + trunkEnd
                          + ' Q ' + midX + ' ' + ySiblingBar + ' ' + (midX - radius) + ' ' + ySiblingBar
                          + ' L ' + leftEnd + ' ' + ySiblingBar;
                var dRight = 'M ' + midX + ' ' + trunkEnd
                           + ' Q ' + midX + ' ' + ySiblingBar + ' ' + (midX + radius) + ' ' + ySiblingBar
                           + ' L ' + rightEnd + ' ' + ySiblingBar;
                addCornerPath(dLeft, {
                    linkFrom: linkFromId,
                    linkTo:   sorted[0].id,
                    linkType: 'couple-trunk',
                    forkId:   forkId,
                    dashed:   !!isDashed
                });
                addCornerPath(dRight, {
                    linkFrom: linkFromId,
                    linkTo:   sorted[sorted.length - 1].id,
                    linkType: 'couple-trunk',
                    forkId:   forkId,
                    dashed:   !!isDashed
                });
            } else {
                var horzDir = (midX <= leftEnd) ? 1 : -1;
                var farEnd  = (horzDir === 1) ? rightEnd : leftEnd;
                var dL = 'M ' + midX + ' ' + yMarriage
                       + ' L ' + midX + ' ' + trunkEnd
                       + ' Q ' + midX + ' ' + ySiblingBar + ' ' + (midX + horzDir * radius) + ' ' + ySiblingBar
                       + ' L ' + farEnd + ' ' + ySiblingBar;
                addCornerPath(dL, {
                    linkFrom: linkFromId,
                    linkTo:   sorted[0].id,
                    linkType: 'couple-trunk',
                    forkId:   forkId,
                    dashed:   !!isDashed
                });
            }

            // Per-child stub — straight vertical from bar to child bottom.
            // Each stub honors that child's own line style (McGoldrick).
            // No Q corner at the stub-bar junction (sharp T-junction is
            // visually clean and matches the "straight lines stay straight"
            // principle).
            sorted.forEach(function (c) {
                addLine(c.rect.cx, ySiblingBar, c.rect.cx, c.rect.bottom, {
                    linkFrom: linkFromId,
                    linkTo:   c.id,
                    linkType: linkType,
                    forkId:   forkId,
                    kind:     'descent-' + kindOfChildStyle(c.style, isDashed),
                    dashed:   c.style ? c.style === 'dashed' : !!isDashed,
                    dotted:   c.style === 'dotted'
                });
                // JUNCTION BEAD (Variant A preview, Violetka 2026-08-10):
                // a small node where the child's PERSONAL connector attaches
                // to the shared sibling bar. Makes the style switch (solid
                // rail → dashed/dotted personal drop) read as "bus + connector"
                // instead of one line changing style mid-way — critical for
                // END-of-bar children (Adam) where rail flows into the drop.
                var bead = document.createElementNS(SVG_NS, 'circle');
                bead.setAttribute('cx', c.rect.cx); bead.setAttribute('cy', ySiblingBar);
                bead.setAttribute('r', 3.5);
                bead.setAttribute('fill', '#FFFFFF');
                bead.setAttribute('data-link-role', 'junction');
                bead.setAttribute('data-fork', forkId);
                bead.style.pointerEvents = 'none';
                svg.appendChild(bead);
            });
        }

        // EX-SPOUSE PASS-UNDER (Violetka 2026-05-18)
        // The dashed line sits at the cards' VERTICAL CENTER, runs across the
        // gaps between cards, and "disappears behind" each in-between card on
        // the same row. Short vertical ticks at each obstacle's outer edges
        // mark the entry / exit points where the line tucks under.
        var anchor = rectOf(layout.anchor.id);
        // BUGFIX 2026-05-19: was `if (anchor && exSpouses.length)` which meant
        // anchors with ONLY current spouses (e.g. John Johnson with Sarah, no
        // exes) got zero lines drawn. The exSpouses.forEach handles the
        // empty-array case gracefully, so just gate on `anchor` existing.
        // Violetka 2026-05-19: "линиите трябва да са правилни" — applies to
        // every anchor, not just those with former marriages.
        if (anchor) {
            // y of the pass-under line — middle of the anchor row cards, so it
            // reads as a horizontal between gaps. Cards have z-index 1 over the
            // SVG (z-index 0), so the line is naturally hidden behind the cards
            // without us having to "skip" the obstacle's horizontal range —
            // visually only the gap segments remain, which is the desired effect.
            // Two distinct Y bands so the current and former marriage lines
            // don't share pixels. Violetka 2026-05-18: "правата е отгоре,
            // пунктираната е отдолу". Current (solid) marriage stays as the
            // primary, on top; former (dashed) marriage drops below so its
            // 10 px ticks never cross the solid stroke above.
            var yLineCurrent = anchor.cy - 8;     // primary: solid, current marriage — ABOVE
            var yLineFormer  = anchor.cy + 8;     // secondary: dashed, former marriage — BELOW
            var tickHeight = 10;

            // Helper: drop a "children fork" from a marriage line midpoint to
            // every biological child SHARED between the anchor and the given
            // spouse. Children are above the anchor row in this tree, so the
            // fork goes UP: vertical from midX,yMarriage → up to the sibling
            // bar Y → horizontal sibling bar across the sharedChildren cxes →
            // short vertical stubs from each child's bottom down to the bar.
            // For a single shared child, the sibling bar collapses to a single
            // vertical (no horizontal segment needed).
            // Defined BEFORE both marriage loops so it's reachable from each.
            function drawChildrenFork(midX, yMarriage, spouseId, linkType) {
                var spouse = (typeof peopleById === 'function') ? peopleById(spouseId) : null;
                if (!spouse) return;
                var anchorPerson = (typeof peopleById === 'function') ? peopleById(layout.anchor.id) : null;
                // Build a map of childId → relationship-type per parent. A
                // couple→child line is drawn ONLY when BOTH parents have the
                // SAME bond type — i.e. both 'child' (bio couple), or both
                // 'adopted-child' / 'foster-child' (joint legal couple).
                // Mixed cases (bio mom + step dad) are SKIPPED here so we
                // don't drag a misleading dashed line from the new couple to
                // a child who is really bio of the OTHER (former) couple.
                // The bio side's own line still draws via its bio-couple or
                // solo-parent fork. Violetka 2026-05-20: "Emma е био-дъщеря —
                // не я показвай свързана към step-couple".
                function childRelMap(person) {
                    var m = {};
                    (person && person.relationships || []).forEach(function (r) {
                        if (!r || !r.toId || !r.type) return;
                        // needsClarification links DO draw (style = kind of bond;
                        // the amber DOT carries certainty — two separate channels).
                        if (!isChildType(r.type)) return;
                        m[r.toId] = String(r.type).toLowerCase();
                    });
                    return m;
                }
                var anchorChildMap = childRelMap(anchorPerson);
                var spouseChildMap = childRelMap(spouse);
                var anchorChildren = (layout.descendants && layout.descendants[0]) || [];
                // McGoldrick per-child line styles: solid (bio), dashed
                // (adopted), dotted (foster). Step kids are SKIPPED — the
                // step relationship is conveyed via the card's role label,
                // not a separate line from the step-couple.
                var shared = anchorChildren
                    .filter(function (c) {
                        var a = anchorChildMap[c.id], b = spouseChildMap[c.id];
                        if (!a || !b) return false;
                        return determineChildBondStyle(a, b) !== 'skip';
                    })
                    .map(function (c) {
                        var style = determineChildBondStyle(anchorChildMap[c.id], spouseChildMap[c.id]);
                        return { id: c.id, rect: rectOf(c.id), style: style };
                    })
                    .filter(function (c) { return !!c.rect; });
                if (!shared.length) return;
                drawUnifiedFork(midX, yMarriage, anchor.top, shared, layout.anchor.id, linkType || 'spouse-children', false, spouseId);
            }

            // SOLO-PARENT anchor (Violetka 2026-08-06 — Emma with Sofia but
            // no partner): no spouse → no marriage midpoint → children got
            // NO line at all. Draw the solo-parent fork from the anchor —
            // but NEVER for a child whose OTHER parent is on the canvas:
            // that child hangs from the (former-)partnership line instead.
            // Violetka 2026-08-10: on Jack's tree Emma got a direct line to
            // Jack's card even though Sarah (her mother, his ex) is right
            // there — the descent must read through the Sarah–Jack line.
            if (!(layout.spouses || []).length && (layout.descendants && layout.descendants[0] || []).length) {
                var soloKids = layout.descendants[0].filter(function (kid) {
                    var kp = peopleById(kid.id);
                    if (!kp) return true;
                    var otherParentOnCanvas = (kp.relationships || []).some(function (r) {
                        if (!r || !/^(parent|adoptive-parent|adopted-parent|foster-parent|step-parent)$/i.test(String(r.type))) return false;
                        if (r.toId === layout.anchor.id) return false;
                        return !!rectOf(r.toId);
                    });
                    return !otherParentOnCanvas;
                });
                if (soloKids.length) drawSoloParentFork(layout.anchor.id, soloKids);
            }

            // Collect rects for every other card in the SAME row (anchor row).
            // We approximate "same row" as cy within 30 px of anchor.cy.
            var sameRowRects = [];
            var allCards = canvas.querySelectorAll('[data-person]');
            for (var i = 0; i < allCards.length; i++) {
                var pid = allCards[i].getAttribute('data-person');
                if (!pid || pid === layout.anchor.id) continue;
                var r = rectOf(pid);
                if (!r) continue;
                if (Math.abs(r.cy - anchor.cy) > 30) continue;
                sameRowRects.push({ id: pid, rect: r });
            }

            // CURRENT MARRIAGE (Violetka 2026-05-18): anchor ↔ current spouse.
            // Single SOLID straight line at yLineCurrent, no ticks, no clearance —
            // cards are adjacent so no obstacle to dodge. Plus children fork
            // dropping from the marriage midpoint UP to each shared biological
            // child's bottom edge ("от нея ще излязват линиите към 3те деца").
            (layout.spouses || []).forEach(function (s) {
                var sp = rectOf(s.person.id);
                if (!sp) return;
                // Endpoints: from the spouse's NEAR edge to the anchor's NEAR edge.
                var fromX, toX;
                if (sp.cx < anchor.cx) { fromX = sp.right;     toX = anchor.left;  }
                else                   { fromX = anchor.right; toX = sp.left;      }
                addLine(fromX, yLineCurrent, toX, yLineCurrent, {
                    linkFrom: layout.anchor.id,
                    linkTo:   s.person.id,
                    linkType: 'spouse',
                    kind:     'partner-current'
                });
                // Children fork at the marriage midpoint
                var midX = (fromX + toX) / 2;
                drawChildrenFork(midX, yLineCurrent, s.person.id, 'spouse-children');
            });

            layout.exSpouses.forEach(function (s) {
                var ex = rectOf(s.person.id);
                if (!ex) return;
                // Range between ex and anchor along x. Direction-agnostic.
                var xL = Math.min(ex.right, anchor.left);
                var xR = Math.max(ex.right, anchor.left);
                // We're going to walk from anchor.left toward ex.right (right→left
                // in the common case where ex is left of anchor). Normalize by
                // sorting endpoints by x.
                var fromX = anchor.left;
                var toX   = ex.right;
                if (toX > fromX) { var tmp = fromX; fromX = toX; toX = tmp; }
                // Now fromX > toX — segment runs RIGHT→LEFT.

                // PASS-UNDER DASHED LINE with vertical tick markers at each
                // in-between card's edges. The ticks visually communicate
                // "the line tucks under this card here". Pattern locked
                // 2026-05-18, restored 2026-05-20 ("вчера лините беше супер").
                var obstacles = sameRowRects.filter(function (o) {
                    if (o.id === s.person.id) return false;
                    return o.rect.left > toX + 2 && o.rect.right < fromX - 2;
                }).sort(function (a, b) { return b.rect.cx - a.rect.cx; });

                var edgeClearance = 4;
                var halfTick = tickHeight / 2;
                var cursor = fromX;
                var linkOpts = {
                    linkFrom: layout.anchor.id,
                    linkTo:   s.person.id,
                    linkType: 'former-spouse'
                };
                // Genogram standard (2026-08-06): divorce is a SOLID line —
                // the marriage was a fact — marked with TWO slashes. Dashed
                // is reserved for informal partnership (and adopted descent).
                obstacles.forEach(function (o) {
                    var rightStopX = o.rect.right + edgeClearance;
                    var leftStopX  = o.rect.left  - edgeClearance;
                    addLine(cursor, yLineFormer, rightStopX, yLineFormer, Object.assign({ kind: 'divorced' }, linkOpts));
                    addLine(rightStopX, yLineFormer - halfTick, rightStopX, yLineFormer + halfTick, linkOpts);
                    addLine(leftStopX,  yLineFormer - halfTick, leftStopX,  yLineFormer + halfTick, linkOpts);
                    cursor = leftStopX;
                });
                addLine(cursor, yLineFormer, toX, yLineFormer, Object.assign({ kind: 'divorced' }, linkOpts));
                addStatusSlashes((cursor + toX) / 2, yLineFormer, 2, 'divorced');

                // Children fork from the segment closest to the ex (so the
                // vertical never crosses any obstacle).
                var formerForkX = (cursor + toX) / 2;
                drawChildrenFork(formerForkX, yLineFormer, s.person.id, 'former-children');
            });
        }

        // ────────────────────────────────────────────────────────────
        // ANCESTOR GENERATIONS — Sarah's parents, grandparents, great-…
        // ────────────────────────────────────────────────────────────
        // Same locked pattern as anchor's marriages, applied for every
        // ancestor generation in layout.ancestors:
        //   • Married pair → SOLID marriage line at their row's cy + a
        //     rounded fork up to each child SHARED with the spouse.
        //   • Solo parent (no spouse rendered in the same generation) →
        //     single rounded fork from the parent's top edge up to each
        //     of their children that's rendered in the next inner gen.
        // childGen is the generation one step closer to the anchor:
        //   genIdx 0 → [anchor], genIdx 1 → ancestors[0], etc.
        (layout.ancestors || []).forEach(function (generation, genIdx) {
            if (!generation || !generation.length) return;
            // childGen = the row directly BELOW this ancestor row, where the
            // shared-children fork should land. For genIdx=0 (anchor's
            // parents) the child row is the anchor PLUS all siblings —
            // because Sarah & John (current marriage) share Liam/Lisa/Noah
            // (Emma's half-siblings on the anchor row), and we want a fork
            // from Sarah-John midpoint up to those siblings, not just to
            // the anchor. Violetka 2026-05-20.
            var childGen = (genIdx === 0)
                ? [layout.anchor].concat((layout.siblings || []))
                : layout.ancestors[genIdx - 1];
            if (!childGen || !childGen.length) return;
            // Extended-family cards (aunts/uncles) live on the child row in
            // the DOM but NOT in layout.ancestors — include every RENDERED
            // child of this generation so their descent line draws (dashed
            // for adopted Adam). Violetka 2026-08-10.
            if (window.__paTreeShowExtended) {
                var cgIds = {};
                childGen.forEach(function (c) { if (c && c.id) cgIds[c.id] = true; });
                generation.forEach(function (gp) {
                    var gpd = peopleById(gp.id);
                    if (!gpd) return;
                    (gpd.relationships || []).forEach(function (r) {
                        if (!r || !isChildType(r.type) || cgIds[r.toId]) return;
                        if (!rectOf(r.toId)) return;
                        var cp = peopleById(r.toId);
                        if (cp) { childGen = childGen.concat([cp]); cgIds[r.toId] = true; }
                    });
                });
            }

            // 1. Find pairs within this generation. Detects BOTH current
            //    marriages AND former marriages — a parent row can contain
            //    e.g. Jack (Emma's bio dad, divorced from Sarah) + Sarah
            //    (Emma's bio mom, currently married to John) + John (step
            //    dad), so Sarah ends up in TWO pairs: dashed line to Jack
            //    (former) and solid line to John (current). Each pair gets
            //    its own line + its own shared-children fork.
            //    Violetka 2026-05-20: "защо тук я нямя пунктираната линия
            //    между Сара и Джак".
            var marriedPairs = [];       // [[idA, idB, isFormer], ...]
            var paired = {};              // person in ANY pair (current or former)
            for (var i = 0; i < generation.length; i++) {
                for (var j = i + 1; j < generation.length; j++) {
                    var pA = (typeof peopleById === 'function') ? peopleById(generation[i].id) : null;
                    if (!pA) continue;
                    var idA = generation[i].id;
                    var idB = generation[j].id;
                    var currentMatch = false, formerMatch = false;
                    (pA.relationships || []).forEach(function (r) {
                        if (!r || r.toId !== idB || !r.type) return;
                        if (isFormerSpouseType(r.type)) formerMatch = true;
                        else if (isSpouseType(r.type))  currentMatch = true;
                    });
                    if (currentMatch) {
                        marriedPairs.push([idA, idB, false]);
                        paired[idA] = true;
                        paired[idB] = true;
                    } else if (formerMatch) {
                        marriedPairs.push([idA, idB, true]);
                        paired[idA] = true;
                        paired[idB] = true;
                    }
                }
            }

            // 2. Marriage line + shared-child fork for each pair.
            marriedPairs.forEach(function (pair) {
                drawAncestorMarriagePair(pair[0], pair[1], childGen, pair[2]);
            });

            // 3. Solo-parent fork for unpaired members.
            generation.forEach(function (person) {
                if (paired[person.id]) return;
                drawSoloParentFork(person.id, childGen);
            });

            // 4. Paired parents who have children NOT shared with their
            //    current partner — draw a solo fork to those specific
            //    children. E.g. Sarah is paired with John (current
            //    marriage) but has Emma from a former marriage with Jack
            //    who isn't rendered → fork from Sarah alone to Emma.
            //    Violetka 2026-05-22: "защо не са свързани братата и
            //    сестрите". Without this, Emma stays disconnected in
            //    Liam's tree because Jack isn't rendered there.
            generation.forEach(function (person) {
                if (!paired[person.id]) return;
                // Find this person's children that are in childGen but
                // NOT in any pair's sharedChildren (i.e. they only have
                // ONE of the paired parents as a bio parent).
                var pData = peopleById(person.id);
                if (!pData) return;
                var myChildIds = (pData.relationships || [])
                    .filter(function (r) { return r && String(r.type).toLowerCase() === 'child'; })
                    .map(function (r) { return r.toId; });
                if (!myChildIds.length) return;
                // Build the set of "shared with my partner" children —
                // ONLY counts BIO children (type === 'child'), not step /
                // adopted / foster (which are legal-only and shouldn't
                // count as "shared" for connection-line purposes). Without
                // this, John's step-child edge to Emma was making us think
                // Emma was shared with him → Sarah's bio-only Emma line
                // never drew. Violetka 2026-05-22.
                var sharedWithPartner = {};
                marriedPairs.forEach(function (pair) {
                    var partnerId = pair[0] === person.id ? pair[1]
                                  : pair[1] === person.id ? pair[0] : null;
                    if (!partnerId) return;
                    var partnerData = peopleById(partnerId);
                    if (!partnerData) return;
                    (partnerData.relationships || []).forEach(function (r) {
                        if (r && String(r.type).toLowerCase() === 'child') {
                            sharedWithPartner[r.toId] = true;
                        }
                    });
                });
                // Children of mine NOT shared with my partner AND in childGen
                var unsharedKids = childGen.filter(function (c) {
                    return myChildIds.indexOf(c.id) !== -1 && !sharedWithPartner[c.id];
                });
                if (unsharedKids.length) {
                    drawSoloParentFork(person.id, unsharedKids);
                }
            });
        });

        // ────────────────────────────────────────────────────────────
        // DESCENDANT GENERATIONS — for each generation in descendants[],
        // find married pairs (with descendantSpouses) and draw forks UP
        // to the next-deeper generation's shared children. Mirrors the
        // ancestors logic. Violetka 2026-05-22.
        // ────────────────────────────────────────────────────────────
        // Build the per-row collection: descendants[gen] PLUS any
        // descendantSpouses tagged to that gen, so we can find pairs.
        var descRows = (layout.descendants || []).map(function (gen, genIdx) {
            var row = gen.slice();
            (layout.descendantSpouses || []).forEach(function (ds) {
                if (ds.genIdx === genIdx) row.push(ds.person);
            });
            return row;
        });
        // For each gen (0=children, 1=grandchildren, …) walk DOWN to find
        // pairs whose children are in gen+1 (deeper). Skip the last gen
        // (no further descendants).
        descRows.forEach(function (rowMembers, genIdx) {
            if (genIdx >= descRows.length - 1) return;        // no deeper gen
            var nextGen = layout.descendants[genIdx + 1] || [];
            if (!nextGen.length) return;

            // Find pairs within this row (current + former marriages)
            var dPairs = [];
            var dPaired = {};
            for (var i = 0; i < rowMembers.length; i++) {
                for (var j = i + 1; j < rowMembers.length; j++) {
                    var pA = peopleById(rowMembers[i].id);
                    if (!pA) continue;
                    var idA = rowMembers[i].id;
                    var idB = rowMembers[j].id;
                    var curr = false, former = false;
                    (pA.relationships || []).forEach(function (r) {
                        if (!r || r.toId !== idB || !r.type) return;
                        if (isFormerSpouseType(r.type)) former = true;
                        else if (isSpouseType(r.type))  curr = true;
                    });
                    if (curr)       { dPairs.push([idA, idB, false]); dPaired[idA] = dPaired[idB] = true; }
                    else if (former){ dPairs.push([idA, idB, true]);  dPaired[idA] = dPaired[idB] = true; }
                }
            }
            // Paired parents → marriage line + shared-children fork
            dPairs.forEach(function (pair) {
                drawAncestorMarriagePair(pair[0], pair[1], nextGen, pair[2]);
            });
            // Solo parents → single fork to children that are theirs
            rowMembers.forEach(function (member) {
                if (dPaired[member.id]) return;
                drawSoloParentFork(member.id, nextGen);
            });
        });

        function drawAncestorMarriagePair(idA, idB, childGen, isFormer) {
            var rA = rectOf(idA);
            var rB = rectOf(idB);
            if (!rA || !rB) return;
            // Marriage line at the average cy of the two cards. When a row
            // has BOTH a current and a former marriage involving the same
            // person (e.g. Emma's parents row: Jack–Sarah former + Sarah–
            // John current), offset the two lines on two Y-bands so they
            // don't share pixels — same pattern as anchor row's yLineCurrent
            // /yLineFormer split.
            var baseY = (rA.cy + rB.cy) / 2;
            var pYLine = isFormer ? baseY + 8 : baseY - 8;
            var pFromX, pToX;
            if (rA.cx < rB.cx) { pFromX = rA.right; pToX = rB.left; }
            else               { pFromX = rB.right; pToX = rA.left; }
            addLine(pFromX, pYLine, pToX, pYLine, {
                linkFrom: idA,
                linkTo:   idB,
                linkType: isFormer ? 'former-spouse' : 'spouse',
                kind:     isFormer ? 'divorced' : 'partner-current'
            });
            if (isFormer) addStatusSlashes((pFromX + pToX) / 2, pYLine, 2, 'divorced');
            // Shared children — both parents must list the child via SOME
            // parent-child link type (bio, adopted, step, foster). Per-child
            // we compute isBlood = (both sides have type 'child'). Anything
            // else → dashed legal-only line.
            var dataA = (typeof peopleById === 'function') ? peopleById(idA) : null;
            var dataB = (typeof peopleById === 'function') ? peopleById(idB) : null;
            if (!dataA || !dataB) return;
            function pChildRelMap(person) {
                var m = {};
                (person && person.relationships || []).forEach(function (r) {
                    if (!r || !r.toId || !r.type) return;
                    // needsClarification links DO draw (marker carries certainty).
                    if (!isChildType(r.type)) return;
                    m[r.toId] = String(r.type).toLowerCase();
                });
                return m;
            }
            var aMap = pChildRelMap(dataA);
            var bMap = pChildRelMap(dataB);
            // McGoldrick per-child line styles — step kids skipped.
            var sharedChildren = childGen
                .filter(function (c) {
                    if (!aMap[c.id] || !bMap[c.id]) return false;
                    return determineChildBondStyle(aMap[c.id], bMap[c.id]) !== 'skip';
                })
                .map(function (c) {
                    var style = determineChildBondStyle(aMap[c.id], bMap[c.id]);
                    return { id: c.id, rect: rectOf(c.id), style: style };
                })
                .filter(function (c) { return !!c.rect; });
            if (!sharedChildren.length) return;
            var pMidX = (pFromX + pToX) / 2;
            var rowTop = Math.min(rA.top, rB.top);
            drawUnifiedFork(pMidX, pYLine, rowTop, sharedChildren, idA, 'parents-children', false, idB);
        }

        function drawSoloParentFork(parentId, childGen) {
            var pr = rectOf(parentId);
            if (!pr) return;
            var pData = (typeof peopleById === 'function') ? peopleById(parentId) : null;
            if (!pData) return;
            // Per-child relationship-type map — same blood vs legal logic
            // used for paired parents. type === 'child' → blood (solid);
            // adopted/step/foster → legal-only (dashed).
            var pMap = {};
            (pData.relationships || []).forEach(function (r) {
                if (!r || !r.toId || !r.type) return;
                if (!isChildType(r.type)) return;
                pMap[r.toId] = String(r.type).toLowerCase();
            });
            // McGoldrick solo-parent lines:
            //   child           → solid (bio)
            //   adopted-child   → dashed (legal)
            //   foster-child    → dotted (temporary legal)
            //   step-child      → long dash 12/5
            // Step children used to be SKIPPED here (no line at all). That was
            // the old rule, overturned by Violetka 2026-07-31: "a step-child with
            // NO line reads as unconnected — worse than any encoding debate; the
            // bond is real, the legend explains it." determineChildBondStyle and
            // the couple fork already draw 'step'; this solo-parent path was the
            // last place still dropping them.
            var children = childGen
                .filter(function (c) { return !!pMap[c.id]; })
                .map(function (c) {
                    var t = pMap[c.id];
                    var style = (t === 'adopted-child') ? 'dashed'
                              : (t === 'foster-child')  ? 'dotted'
                              : (t === 'step-child')    ? 'step'
                              : 'solid';
                    return { id: c.id, rect: rectOf(c.id), style: style };
                })
                .filter(function (c) { return !!c.rect; });
            if (!children.length) return;
            // Solo parent has no spouse → trunk emerges from the parent's
            // TOP-center. yMarriage = parentRowTop = pr.top so the trunk
            // starts at parent's top edge and the sibling-bar Y falls
            // halfway between children-bottom and parent-top.
            drawUnifiedFork(pr.cx, pr.top, pr.top, children, parentId, 'solo-parent', false);
        }

        // ────────────────────────────────────────────────────────────
        // PLACEHOLDER CONNECTORS — connect empty "Add Father / Mother /
        // Grandmother / …" cards to the child they're a parent of, so
        // empty slots feel part of the family tree (Violetka 2026-05-21:
        // "свържи и празните карти"). Drawn as a rounded L from
        // placeholder.top UP to the bar Y of the child's parent fork,
        // then horizontal to the child's cx + UP into child stub. Solid
        // line because the slot represents the BIO parent who would fill
        // it (per the renderer's ancestor expansion logic).
        // ────────────────────────────────────────────────────────────
        // Helper — for a placeholder, find the nearest card in the row
        // directly below (closer to anchor) and use it as the target for
        // the connecting line. This handles BOTH real-person targets
        // (data-person) AND placeholder→placeholder chains in higher
        // generations, without needing brittle id matching.
        function elRectInCanvas(el) {
            var r = el.getBoundingClientRect();
            return {
                left:   r.left   - canvasRect.left,
                right:  r.right  - canvasRect.left,
                top:    r.top    - canvasRect.top,
                bottom: r.bottom - canvasRect.top,
                cx:     (r.left + r.right) / 2  - canvasRect.left,
                cy:     (r.top + r.bottom) / 2  - canvasRect.top
            };
        }
        function nearestCardInRowBelow(ph) {
            var row = ph.closest('.ftree-row');
            if (!row) return null;
            // The row CLOSER to the anchor is the previous sibling .ftree-row
            // (rows are emitted descendants-first, then anchor row, then
            // ancestors — so for an ancestor placeholder, the inner row is
            // the PREVIOUS sibling in DOM order).
            var prev = row.previousElementSibling;
            while (prev && !prev.classList.contains('ftree-row')) {
                prev = prev.previousElementSibling;
            }
            if (!prev) return null;
            var cards = prev.querySelectorAll('.ftree-card');
            if (!cards.length) return null;
            var phRect = elRectInCanvas(ph);
            var best = null, bestDist = Infinity;
            cards.forEach(function (c) {
                var r = elRectInCanvas(c);
                var d = Math.abs(r.cx - phRect.cx);
                if (d < bestDist) { bestDist = d; best = r; }
            });
            return best;
        }

        var phCards = canvas.querySelectorAll('.ftree-card-add-placeholder');
        phCards.forEach(function (ph) {
            var childId = ph.getAttribute('data-parent-id');
            if (!childId) return;
            var phRectAbs = ph.getBoundingClientRect();
            // Prefer real-person target by id, fall back to positional
            // matching for placeholder→placeholder chains.
            var childRect = rectOf(childId) || nearestCardInRowBelow(ph);
            if (!childRect) return;
            var phCx = (phRectAbs.left + phRectAbs.right) / 2 - canvasRect.left;
            var phTop = phRectAbs.top - canvasRect.top;
            var barY = (childRect.bottom + phTop) / 2;
            var radius = 8;
            var horzDir = (childRect.cx > phCx) ? 1 : -1;
            var d;
            if (Math.abs(childRect.cx - phCx) < radius) {
                d = 'M ' + phCx + ' ' + phTop + ' L ' + phCx + ' ' + childRect.bottom;
            } else {
                d = 'M ' + phCx + ' ' + phTop
                  + ' L ' + phCx + ' ' + (barY + radius)
                  + ' Q ' + phCx + ' ' + barY + ' ' + (phCx + horzDir * radius) + ' ' + barY
                  + ' L ' + (childRect.cx - horzDir * radius) + ' ' + barY
                  + ' Q ' + childRect.cx + ' ' + barY + ' ' + childRect.cx + ' ' + (barY - radius)
                  + ' L ' + childRect.cx + ' ' + childRect.bottom;
            }
            addCornerPath(d, {
                linkFrom: ph.getAttribute('data-placeholder-id') || 'placeholder',
                linkTo:   childId,
                linkType: 'placeholder-parent'
            });
        });

        // Install hover binding ONCE per page (idempotent). When the cursor
        // enters any tagged path, every path with the same data-link-from /
        // data-link-to pair lights up, and so do the two endpoint cards.
        // Pointer-events on each path were already set to "stroke" so only
        // the painted line catches the hover.
        installFtreeLineHover(canvas, svg);
    }

    var __ftreeHoverInstalled = false;
    // Human-readable label for a line's data-link-type. Three-pattern
    // system: solid (blood/current), dotted (legal-only), dashed (former).
    // Used by the hover tooltip. Violetka 2026-05-20.
    function ftreeLinkTypeLabel(linkType) {
        switch (linkType) {
            case 'spouse':           return 'Current marriage';
            case 'former-spouse':    return 'Former marriage';
            case 'spouse-children':  return 'Biological child';
            case 'former-children':  return 'Biological child (from former marriage)';
            case 'parents-children': return 'Biological descent';
            case 'solo-parent':      return 'Biological parent';
            case 'legal-child':      return 'Adopted, step or foster';
            default:                 return '';
        }
    }
    function installFtreeLineHover(canvas, svg) {
        if (__ftreeHoverInstalled) return;
        __ftreeHoverInstalled = true;
        // Single tooltip node reused across all line hovers. Same glass
        // styling as the existing branch-marker tooltip — see
        // .ftree-line-tooltip in _shared.css.
        var tip = document.createElement('div');
        tip.className = 'ftree-line-tooltip';
        tip.setAttribute('aria-hidden', 'true');
        document.body.appendChild(tip);
        function showTip(text, x, y) {
            if (!text) return;
            tip.textContent = text;
            tip.style.left = x + 'px';
            tip.style.top  = y + 'px';
            tip.classList.add('open');
        }
        function hideTip() { tip.classList.remove('open'); }
        function applyHover(target, on) {
            // Fork-aware: if the path belongs to a couple→children fork
            // (data-fork attribute), highlight ALL paths + ALL persons in
            // the fork (both parents + every child). Persons are derived
            // by unioning data-link-from + data-link-to across all paths
            // sharing the same data-fork. Hovering one child's line lights
            // up the whole family branch. Violetka 2026-05-21.
            var forkId = target.getAttribute('data-fork');
            if (forkId) {
                var forkPaths = svg.querySelectorAll('[data-fork="' + forkId + '"][data-link-role="paint"]');
                if (forkPaths.length) {
                    forkPaths.forEach(function (p) {
                        p.classList.toggle('ftree-link-hot', on);
                    });
                    // Resolve all persons: from the global fork map if
                    // present (includes the partner who isn't in any
                    // linkFrom/linkTo), else fall back to unioning the
                    // path attributes.
                    var personSet = {};
                    var registered = window.__paFTreeForkPersons && window.__paFTreeForkPersons[forkId];
                    if (registered && registered.length) {
                        registered.forEach(function (pid) { personSet[pid] = true; });
                    } else {
                        forkPaths.forEach(function (p) {
                            var f = p.getAttribute('data-link-from'); if (f) personSet[f] = true;
                            var t = p.getAttribute('data-link-to');   if (t) personSet[t] = true;
                        });
                    }
                    Object.keys(personSet).forEach(function (pid) {
                        var c = canvas.querySelector('[data-person="' + pid + '"]');
                        if (c) c.classList.toggle('ftree-card-hot', on);
                    });
                    return;
                }
            }
            // Fallback per-edge highlight for marriage / ex-marriage lines
            var from = target.getAttribute('data-link-from');
            var to   = target.getAttribute('data-link-to');
            if (!from || !to) return;
            var sel = '[data-link-from="' + from + '"][data-link-to="' + to + '"][data-link-role="paint"]';
            svg.querySelectorAll(sel).forEach(function (p) {
                p.classList.toggle('ftree-link-hot', on);
            });
            [from, to].forEach(function (pid) {
                var card = canvas.querySelector('[data-person="' + pid + '"]');
                if (card) card.classList.toggle('ftree-card-hot', on);
            });
        }
        svg.addEventListener('mouseover', function (e) {
            var t = e.target.closest('[data-link-from][data-link-to]');
            if (!t) return;
            applyHover(t, true);
            // KIND FIRST (Violetka 2026-08-10: "това е грешка" — Adam's
            // adopted stub said "Biological descent"). data-kind is the
            // semantic truth per SEGMENT; data-link-type only knows which
            // structure drew it, so a mixed bio+adopted fork mislabels.
            // The shared trunk/bar has no kind → neutral label.
            var KIND_LABEL = {
                'descent-bio':     'Biological descent',
                'descent-adopted': 'Adopted descent',
                'descent-foster':  'Foster descent',
                'partner-current': 'Current marriage',
                'partner-informal':'Partnership',
                'separated':       'Separated',
                'divorced':        'Divorced / Dissolved'
            };
            var kind = t.getAttribute('data-kind');
            var label = KIND_LABEL[kind]
                || (t.getAttribute('data-link-type') === 'couple-trunk' ? 'Parents & children' : '')
                || ftreeLinkTypeLabel(t.getAttribute('data-link-type'));
            if (label) showTip(label, e.clientX, e.clientY);
        });
        svg.addEventListener('mousemove', function (e) {
            var t = e.target.closest('[data-link-from][data-link-to]');
            if (!t) return;
            if (tip.classList.contains('open')) {
                tip.style.left = e.clientX + 'px';
                tip.style.top  = e.clientY + 'px';
            }
        });
        svg.addEventListener('mouseout', function (e) {
            var t = e.target.closest('[data-link-from][data-link-to]');
            if (t) applyHover(t, false);
            hideTip();
        });
    }

    // ────────────────────────────────────────────────────────────
    // Convenience: mount + render + draw lines
    // ────────────────────────────────────────────────────────────
    function paFamilyTreeMount(anchorId, opts) {
        var container = document.getElementById('ftreeMount');
        if (!container) return;
        // Apply Generations selector (Violetka 2026-05-18). window.__paTreeGens
        // is the user's selected depth from the bottom-bar control: 1..5, where
        // 5 means "show all available generations (5+)". Pass it through to the
        // builder so layout.ancestors / layout.descendants get clipped.
        opts = opts || {};
        var gens = (typeof window.__paTreeGens === 'number' && window.__paTreeGens > 0)
                 ? window.__paTreeGens : 1;
        if (opts.depthUp == null)   opts.depthUp   = (gens >= 5) ? 5 : gens;
        if (opts.depthDown == null) opts.depthDown = (gens >= 5) ? 5 : gens;
        // Extended family ON needs the grandparents IN THE LAYOUT too — the
        // card renderer raised its own depth, but the LINE renderer walks
        // layout.ancestors, so uncles floated lineless (2026-08-10).
        if (window.__paTreeShowExtended && opts.depthUp < 2) opts.depthUp = 2;
        var layout = paBuildTreeForAnchor(anchorId || window.__paTreeFocusId || 'sj', opts);
        if (!layout) return;
        paRenderTree(layout, container);
        // Expose state for Phase 2 (click-to-recenter)
        window.__paTreeFocusId = layout.anchor.id;
        window.__paTreeLayout = layout;
        // Sync URL hash + breadcrumb chip
        try { syncUrlHash(layout.anchor.id); } catch (e) {}
        renderBreadcrumb(layout.anchor);
        // Canonical Plan Owner avatar sync — paRenderTree wrote person.photo
        // straight from peopleStore, but Sarah's LIVE photo (user upload) is
        // on window.planOwnerPhoto and applied by the global walker. Without
        // this, the Family Tree summary card for Sarah shows the stock seed
        // photo while every other surface (sidebar, header, profile, print)
        // shows the user's upload. Violetka 2026-05-19: "когато променя
        // снимката на плановнера тя се променя навсякъде освен в семейното
        // дърво в съмари карта". The walker resolves [data-person] wrappers
        // and applies window.planOwnerPhoto for the 'sj' card.
        if (typeof window.paSyncPersonAvatars === 'function') {
            try { window.paSyncPersonAvatars(); } catch (e) {}
        }
        // Phase 3 — draw connection lines (defer to next frame so DOM has layout)
        requestAnimationFrame(function () {
            try { paRenderTreeLines(layout); } catch (e) {}
            // Shrink long role labels ("Biological Grandmother" / "Adopted
            // Step-Father") so each card's role stays on one line. Runs after
            // layout settles so scrollWidth reflects the final glyph metrics.
            try { if (window.paFitFtreeRoles) window.paFitFtreeRoles(container); } catch (e) {}
            // Detect name overflow and tag the inner span so the marquee
            // animation kicks in on hover (only when needed). Violetka
            // 2026-05-20: "ако името е дълго — да се скрива и да се
            // скролва на курсор". Two-pass: rAF for initial paint, then
            // 80 ms timeout to catch any width changes from canvas pan/
            // zoom transforms or font-loading shifts. Use window.* form
            // to avoid any subtle closure resolution issue.
            try {
                if (typeof window.paDetectNameOverflow === 'function') {
                    window.paDetectNameOverflow(container);
                }
            } catch (e) {}
            setTimeout(function () {
                try {
                    if (typeof window.paDetectNameOverflow === 'function') {
                        window.paDetectNameOverflow(container);
                    }
                } catch (e) {}
                try { if (window.paFitFtreeRoles) window.paFitFtreeRoles(container); } catch (e) {}
                // Re-draw lines after layout stabilizes — placeholder
                // connectors need final rect positions. Without this
                // retry, freshly-rendered placeholders sometimes miss
                // their connecting lines. Violetka 2026-05-21.
                try { paRenderTreeLines(layout); } catch (e) {}
                // Recenter LAST — after the final layout is measurable.
                // Fixes nested-anchor trees sliding off the left edge
                // (Violetka 2026-08-06): pan is derived from the NEW
                // anchor card's real position, never the old width.
                try { if (window.__paTreeRecenter) window.__paTreeRecenter(); } catch (e) {}
            }, 80);
        });
    }
    // Tag a single .ftree-name element if its inner text overflows.
    // Idempotent — safe to call repeatedly. Only writes when value changes
    // so we don't restart the marquee animation mid-hover.
    function tagNameOverflow(nameEl) {
        if (!nameEl) return;
        var textEl = nameEl.querySelector('.ftree-name-text');
        if (!textEl) return;
        var overflow = textEl.scrollWidth - nameEl.clientWidth;
        var current = textEl.getAttribute('data-overflow');
        if (overflow > 4) {
            var target = String(overflow);
            if (current !== target) {
                textEl.setAttribute('data-overflow', target);
                textEl.style.setProperty('--name-overflow', '-' + overflow + 'px');
            }
        } else if (current !== null) {
            textEl.removeAttribute('data-overflow');
            textEl.style.removeProperty('--name-overflow');
        }
    }
    function detectNameOverflow(container) {
        if (!container) return;
        var names = container.querySelectorAll('.ftree-name');
        names.forEach(tagNameOverflow);
    }
    // Expose so external callers (post-save re-renders, etc.) can refresh
    window.paDetectNameOverflow = detectNameOverflow;
    window.paTagNameOverflow = tagNameOverflow;
    // Just-in-time detection on hover — guarantees the marquee fires even if
    // the bulk post-paint pass missed the card (timing race with line render,
    // canvas transform, font load, etc.). Event delegation on document so it
    // works across re-renders. Violetka 2026-05-20.
    if (!window.__paFTreeHoverDetectorWired) {
        window.__paFTreeHoverDetectorWired = true;
        document.addEventListener('mouseover', function (e) {
            var card = e.target && e.target.closest ? e.target.closest('.ftree-card') : null;
            if (!card) return;
            var nameEl = card.querySelector('.ftree-name');
            if (!nameEl) return;
            // Tag every time so transforms / font-shifts get re-measured
            tagNameOverflow(nameEl);
        }, true);
    }
    window.paRenderTreeLines = paRenderTreeLines;
    // Re-draw lines on window resize (layout may shift)
    window.addEventListener('resize', function () {
        if (window.__paTreeLayout) {
            try { paRenderTreeLines(window.__paTreeLayout); } catch (e) {}
        }
    });

    // ────────────────────────────────────────────────────────────
    // PHASE 2 — Click-to-recenter with smooth animation
    // ────────────────────────────────────────────────────────────
    // Back-stack of previously focused persons (max 5 entries)
    var focusHistory = [];

    function syncUrlHash(personId) {
        if (!personId) return;
        var hash = personId === 'sj' ? '' : ('#' + encodeURIComponent(personId));
        if (location.hash !== hash) {
            history.replaceState(null, '', location.pathname + (hash || location.search));
        }
    }

    function renderBreadcrumb(anchor) {
        var existing = document.getElementById('ftreeBreadcrumb');
        // When viewing someone OTHER than Plan Owner: hide the top tabs row
        // (Family Tree / Family Members / Timeline) — they are Sarah-scoped
        // and irrelevant in a nested anchor view. Breadcrumb is the only
        // navigation needed. Violetka 2026-05-20: "ако превключа към family
        // tree с център някой друг, същата навигация за табовете... май не
        // ми трябва, а трябва да имам back button и viewing".
        document.body.classList.toggle('ft-nested-anchor', anchor.id !== 'sj');
        // No breadcrumb when viewing Plan Owner's tree (default state)
        if (anchor.id === 'sj') {
            if (existing) existing.remove();
            return;
        }
        var sarah = peopleById('sj');
        var sarahName = sarah ? (sarah.firstName || 'Sarah') : 'Plan Owner';
        var anchorName = anchor.name || ((anchor.firstName || '') + ' ' + (anchor.familyName || '')).trim() || 'Person';
        var html = ''
            + '<button class="ftree-bc-back" type="button" onclick="paTreeFocusPerson(\'sj\', event)" aria-label="Back to ' + escHtml(sarahName) + '">'
            +   '<span class="ftree-bc-arrow">←</span>'
            +   '<span class="ftree-bc-label">Back to ' + escHtml(sarahName) + '</span>'
            + '</button>'
            + '<span class="ftree-bc-sep">·</span>'
            + '<span class="ftree-bc-current">'
            +   '<span class="ftree-bc-current-prefix">Viewing</span> '
            +   '<span class="ftree-bc-current-name">' + escHtml(anchorName) + '\'s family</span>'
            + '</span>';
        if (!existing) {
            existing = document.createElement('div');
            existing.id = 'ftreeBreadcrumb';
            existing.className = 'ftree-breadcrumb';
            // Mount IN the tabs row, where the tabs were (2026-08-06):
            // [← Back to Sarah · Viewing X's family] …… [Find] [⋯]
            // Falls back to above-canvas only if the row doesn't exist.
            var tabsRow = document.querySelector('.pd-tabs-row');
            var canvas = document.getElementById('ftreeCanvas');
            if (tabsRow) tabsRow.insertBefore(existing, tabsRow.firstChild);
            else if (canvas && canvas.parentNode) canvas.parentNode.insertBefore(existing, canvas);
            else document.body.appendChild(existing);
        }
        existing.innerHTML = html;
    }

    // Click-to-recenter handler — replaces Phase 1 stub
    window.paTreeFocusPerson = function (personId, event) {
        if (event) event.stopPropagation();
        if (!personId) return;
        if (personId === window.__paTreeFocusId) return; // no-op if already focused
        var container = document.getElementById('ftreeMount');
        if (!container) return;
        // Pan reset moved AFTER paFamilyTreeMount (Violetka 2026-08-06):
        // resetting here measured the OLD canvas width — the remount 220ms
        // later changed the layout and nobody re-derived the transform, so
        // nested-anchor trees slid off the left edge. __paTreeRecenter now
        // runs at the end of every mount instead.
        // Push current focus to back-stack
        if (window.__paTreeFocusId && window.__paTreeFocusId !== personId) {
            focusHistory.push(window.__paTreeFocusId);
            if (focusHistory.length > 5) focusHistory.shift();
        }
        // Animate: fade out → swap → fade in. Smooth opacity + slight scale.
        container.style.transition = 'opacity 220ms ease-out, transform 220ms ease-out';
        container.style.opacity = '0';
        container.style.transform = 'scale(0.98)';
        setTimeout(function () {
            // MEASUREMENT HYGIENE (2026-08-10): the fade-out left the
            // container at scale(0.98) — mounting (and __paTreeRecenter's
            // card measurements) under that scale skews panX by ~2% of the
            // canvas width (~150px off-center). Neutralize the transform
            // for the mount, then resume the fade-in.
            container.style.transition = 'none';
            container.style.transform = 'none';
            void container.offsetWidth;
            // Respect the ACTIVE view (Violetka 2026-08-10: refocusing an
            // anchor while in Pedigree re-rendered the Family canvas over
            // the pedigree). paSetTreeView dispatches per __paTreeView.
            if (window.__paTreeView && window.__paTreeView !== 'family' && typeof window.paSetTreeView === 'function') {
                window.__paTreeFocusId = personId;
                window.paSetTreeView(window.__paTreeView);
            } else {
                paFamilyTreeMount(personId);
            }
            container.style.opacity = '0';
            container.style.transform = 'scale(1.02)';
            // Force reflow so next transition runs
            // eslint-disable-next-line no-unused-expressions
            container.offsetHeight;
            container.style.transition = 'opacity 280ms ease-out, transform 280ms ease-out';
            container.style.opacity = '1';
            container.style.transform = 'scale(1)';
        }, 220);
    };

    // Empty "Add X" placeholder click → opens the canonical tree-add modal
    // DIRECTLY (skips the cross picker) with Specific Role pre-selected to
    // the placeholder's role. User can still change the role from the
    // dropdown if needed. Violetka 2026-05-20: "ако натисна тези празни
    // (Add Mother / Add Father), полето Specific Role да е избрана
    // подходящата опция и юзера да може да я промени".
    //
    // Role → F&R type mapping:
    //   Father / Mother              → parent
    //   Grandfather / Grandmother    → parent  (added relative to the placeholder's parentId)
    //   Great-Grandfather / Mother   → parent  (same as above)
    //   Son / Daughter / Child       → child
    //   Brother / Sister / Sibling   → sibling
    //   Husband / Wife / Spouse      → spouse
    window.paTreeAddRelative = function (el) {
        if (!el) return;
        var role = el.getAttribute('data-add-relation') || '';
        var parentId = el.getAttribute('data-parent-id') || '';
        // Determine anchor and Specific Role label.
        var anchorId = window.__paTreeFocusId || 'sj';
        var specificRole = '';
        var frType = 'parent';
        if (/father/i.test(role)) {
            // For grandfather/great-grandfather: anchor is the placeholder's
            // parent-id child (the person whose father we're adding); for
            // father (gen 0): anchor is the tree-focus.
            if (/grandfather/i.test(role)) {
                specificRole = /great/i.test(role) ? 'Biological Father' : 'Biological Father';
                if (parentId) anchorId = parentId;  // add as parent of placeholder's anchor
            } else {
                specificRole = 'Biological Father';
            }
            frType = 'parent';
        } else if (/mother/i.test(role)) {
            if (/grandmother/i.test(role)) {
                specificRole = 'Biological Mother';
                if (parentId) anchorId = parentId;
            } else {
                specificRole = 'Biological Mother';
            }
            frType = 'parent';
        } else if (/son|daughter|child/i.test(role)) {
            specificRole = /daughter/i.test(role) ? 'Biological Daughter' : 'Biological Son';
            frType = 'child';
        } else if (/brother|sister|sibling/i.test(role)) {
            specificRole = /sister/i.test(role) ? 'Biological Sister' : 'Biological Brother';
            frType = 'sibling';
        } else if (/husband|wife|spouse|partner/i.test(role)) {
            specificRole = /wife/i.test(role) ? 'Wife' : 'Husband';
            frType = 'spouse';
        }
        // Map F&R type → picker action.
        var ACTION = {
            parent:  'add-parent',
            child:   'add-child',
            sibling: 'add-sibling',
            spouse:  'add-partner'
        };
        var action = ACTION[frType] || 'add-parent';
        // Position the form just below the clicked placeholder card —
        // same UX as the picker → form flow. Without this, the form opens
        // at the default 200 px document Y which feels disconnected from
        // where the user clicked. Violetka 2026-05-20: "когато натисна
        // празна — вече показа сумари карта — а да се отваря така".
        try {
            // Form card is position:fixed → use VIEWPORT coords (no scroll
            // offset). Form opens just below the clicked placeholder, but
            // CSS clamps the value so the card always fits in viewport
            // even if the placeholder is near the bottom edge.
            var clickedRect = el.getBoundingClientRect();
            document.body.style.setProperty('--ftree-inline-form-top',
                (clickedRect.bottom + 30) + 'px');
            document.body.style.setProperty('--ftree-inline-form-cx',
                (clickedRect.left + clickedRect.width / 2) + 'px');
        } catch (e) {}
        // Open the form modal directly via the same paTreeOpenAddForm used
        // by the picker → form flow. Pre-fill Specific Role after the form
        // mounts (give buildContactEditFormHtml time to render).
        if (typeof window.paTreeOpenAddForm === 'function') {
            window.paTreeOpenAddForm(anchorId, action);
            if (specificRole) {
                setTimeout(function () {
                    var valEl = document.querySelector('#ftreeAddFormHost .lsc-edit-rolelayer2-picker .ee-contact-picker-value');
                    if (valEl) {
                        valEl.textContent = specificRole;
                        valEl.classList.remove('is-placeholder');
                    }
                }, 100);
            }
            return;
        }
        if (typeof window.showToast === 'function') {
            window.showToast('Add ' + role + ' — opens form (paTreeOpenAddForm missing)');
        }
    };

    window.paTreeOpenMenu = function (personId, event) {
        if (event) event.stopPropagation();
        if (personId === 'sj') {
            window.location.href = 'profile.html';
        } else {
            window.location.href = 'record.html#' + encodeURIComponent(personId);
        }
    };

    // Read initial focus from URL hash (so family-tree.html#em opens Emma's tree)
    function readHashFocus() {
        if (location.hash && location.hash.length > 1) {
            var id = decodeURIComponent(location.hash.substring(1));
            if (peopleById(id)) return id;
        }
        return null;
    }
    // Listen for hash changes (back/forward navigation, manual URL edit)
    window.addEventListener('hashchange', function () {
        var id = readHashFocus() || 'sj';
        if (id !== window.__paTreeFocusId) {
            window.paTreeFocusPerson(id);
        }
    });

    // ────────────────────────────────────────────────────────────
    // Public API exports
    // ────────────────────────────────────────────────────────────
    window.paBuildTreeForAnchor = paBuildTreeForAnchor;
    window.paRenderTree = paRenderTree;
    window.paFamilyTreeMount = paFamilyTreeMount;
    /* Alias for addRecord.js compatibility — renders Family Tree after adding new member */
    window.renderFamilyTree = paFamilyTreeMount;
    /* Exposed so alternative layouts (Pedigree, Fan) reuse the SAME canonical
       card and placeholder — one card language across every tree view
       (Violetka 2026-07-31: "картите на рекордите да са същите като в
       Family изгледа"). */
    window.paTreeCardHtml = buildCardHtml;
    window.paTreePlaceholderHtml = buildPlaceholderCard;
    window.paTreeRoleFor = roleForCard;

    // Auto-mount on DOMContentLoaded if #ftreeMount exists.
    // Honors URL hash so family-tree.html#em opens Emma's tree directly.
    function init() {
        if (!document.getElementById('ftreeMount')) return;
        var initialId = readHashFocus() || 'sj';
        paFamilyTreeMount(initialId);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // Slight defer so peopleStore is loaded
        setTimeout(init, 100);
    }

    // 🔴 CRITICAL: Cross-tab sync listener
    // When another tab adds a family member, refresh the tree here
    window.addEventListener('storage', function(e) {
        if (e.key === 'planafter:familyMemberAdded' && e.newValue) {
            try {
                console.log('[familyTree.js] Cross-tab sync: family member added, re-rendering tree...');
                if (window.paFamilyTreeMount && document.getElementById('ftreeMount')) {
                    const currentId = window.__paTreeFocusId || 'sj';
                    window.paFamilyTreeMount(currentId);
                    console.log('[familyTree.js] Tree re-rendered');
                }
            } catch (err) {
                console.error('[familyTree.js] Cross-tab sync error:', err);
            }
        }
    });
})();

/* ════════════════════════════════════════════════════════════════════
   NEEDS CLARIFICATION layer (Tier B, Violetka 2026-08-06)
   State lives ON the relationship link (needsClarification:true, both
   sides). Here: amber dashed lines between flagged pairs, the inline
   confirm popover (no modal), the top-bar counter + filter.
   The amber is the ONLY color with meaning on the canvas.
   ════════════════════════════════════════════════════════════════════ */
(function () {
    function byId(id) { return (window.peopleStore || []).find(function (p) { return p && p.id === id; }); }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
    function ncPairs() {
        var seen = {}, out = [];
        (window.peopleStore || []).forEach(function (p) {
            (p.relationships || []).forEach(function (r) {
                if (!r || !r.needsClarification) return;
                var k = [p.id, r.toId].sort().join('|');
                if (seen[k]) return; seen[k] = 1;
                out.push({ a: p.id, b: r.toId, type: r.type });
            });
        });
        return out;
    }
    // AMBER DOT markers (redesign 2026-08-06): the line keeps its semantic
    // style; an 8px amber dot ON the line carries "the system is not sure".
    // Click opens the clarify popover. Pairs with no drawn line (e.g. a
    // grand-relation) get a corner dot on the created person's card.
    window.paDrawNCLinks = function () {
        var svg = document.getElementById('ftreeLines');
        var canvas = document.getElementById('ftreeCanvas');
        if (!svg || !canvas) return;
        var cRect = canvas.getBoundingClientRect();
        ncPairs().forEach(function (pr) {
            var ea = canvas.querySelector('[data-person="' + pr.a + '"]');
            var eb = canvas.querySelector('[data-person="' + pr.b + '"]');
            if (!ea || !eb) return;
            var ra = ea.getBoundingClientRect(), rb = eb.getBoundingClientRect();
            var hasLine = !!svg.querySelector(
                '[data-link-role="paint"][data-link-from="' + pr.a + '"][data-link-to="' + pr.b + '"],' +
                '[data-link-role="paint"][data-link-from="' + pr.b + '"][data-link-to="' + pr.a + '"]');
            var cx, cy;
            if (hasLine) {
                cx = ((ra.left + ra.right) / 2 + (rb.left + rb.right) / 2) / 2 - cRect.left;
                cy = ((ra.top + ra.bottom) / 2 + (rb.top + rb.bottom) / 2) / 2 - cRect.top;
            } else {
                var t = ra.top > rb.top ? ra : rb;   // the lower (younger/created) card
                cx = t.right - 10 - cRect.left; cy = t.top + 10 - cRect.top;
            }
            var g = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            g.setAttribute('cx', cx); g.setAttribute('cy', cy); g.setAttribute('r', 5);
            g.setAttribute('fill', '#FFD27A');
            g.setAttribute('stroke', '#8a5a00'); g.setAttribute('stroke-width', 1);
            g.setAttribute('data-nc-marker', pr.a + '|' + pr.b);
            g.style.cursor = 'pointer'; g.style.pointerEvents = 'auto';
            g.addEventListener('click', function (e) { e.stopPropagation(); window.paTreeOpenNCPopover(pr.a, e); });
            svg.appendChild(g);
        });
        window.paUpdateNCCounter();
    };
    // Counter in the tabs row: "N relationships need clarification" → filter.
    window.paUpdateNCCounter = function () {
        var row = document.querySelector('.pd-tabs-row');
        if (!row) return;
        var n = ncPairs().length;
        var el = document.getElementById('ftreeNCCounter');
        if (!n) { if (el) el.remove(); return; }
        if (!el) {
            el = document.createElement('button');
            el.id = 'ftreeNCCounter';
            el.type = 'button';
            el.onclick = function () { window.paTreeOpenNCList(); };
            var menu = row.querySelector('.pd-tabs-menu-wrap');
            row.insertBefore(el, menu || null);
        }
        el.textContent = n + ' relationship' + (n > 1 ? 's' : '') + ' need' + (n > 1 ? '' : 's') + ' clarification';
    };
    // Inline popover — options are the EXACT Specific Role values.
    // paFRLayer2ByLayer1 keys are SINGULAR ('Child', 'Parent', …);
    // grand-relations live under 'Extended Family'.
    var L1_OF_TYPE = { child: 'Child', parent: 'Parent', sibling: 'Sibling',
                       grandchild: 'Extended Family', grandparent: 'Extended Family' };
    window.paTreeOpenNCPopover = function (personId, ev) {
        var old = document.getElementById('ftreeNCPopover'); if (old) old.remove();
        var person = byId(personId); if (!person) return;
        var anchorId = window.__paTreeFocusId || 'sj';
        var rel = (person.relationships || []).find(function (r) { return r.needsClarification; });
        if (!rel) return;
        var other = byId(rel.toId) || { name: 'this person' };
        var map = (window.paFRLayer2ByLayer1 || {});
        var opts = map[L1_OF_TYPE[rel.type]] || map['Other'] || ['Step-Relative', 'Biological Relative', 'Adopted Relative'];
        var pop = document.createElement('div');
        pop.id = 'ftreeNCPopover';
        pop.className = 'ftree-nc-popover';
        pop.innerHTML = '<div class="ftree-nc-q">How is <b>' + esc(person.name) + '</b> related to <b>' + esc(other.name) + '</b>?</div>'
            + opts.map(function (o) { return '<label class="ftree-nc-opt"><input type="radio" name="ncRole" value="' + esc(o) + '"><span>' + esc(o) + '</span></label>'; }).join('')
            + '<div class="ftree-nc-actions">'
            + '<button type="button" class="td-resend" onclick="window.paTreeConfirmNC(\'' + esc(personId) + '\',\'' + esc(rel.toId) + '\')">Confirm</button>'
            + '<button type="button" class="ftree-nc-later" onclick="document.getElementById(\'ftreeNCPopover\').remove()">Not sure yet</button></div>';
        document.body.appendChild(pop);
        var card = document.querySelector('[data-person="' + personId + '"]');
        var r = card ? card.getBoundingClientRect() : { right: ev.clientX, top: ev.clientY };
        pop.style.left = Math.min(window.innerWidth - 300, r.right + 12) + 'px';
        pop.style.top = Math.max(12, r.top) + 'px';
    };
    // Bulk clarify LIST (counter click): one place, one rhythm, keyboard
    // works. "Confirm all as Biological" — in most families that is the
    // right answer for every row at once.
    window.paTreeOpenNCList = function () {
        var old = document.getElementById('ftreeNCList'); if (old) old.remove();
        var pairs = ncPairs(); if (!pairs.length) return;
        var wrap = document.createElement('div');
        wrap.id = 'ftreeNCList';
        wrap.className = 'ftree-nc-popover ftree-nc-list';
        var rows = pairs.map(function (pr, i) {
            var a = byId(pr.a) || {}, b = byId(pr.b) || {};
            var opts = (window.paFRLayer2ByLayer1 || {})[({ child: 'Child', parent: 'Parent', sibling: 'Sibling', grandchild: 'Extended Family', grandparent: 'Extended Family' })[pr.type]] || [];
            // Default = the Biological option matching B (shared helper —
            // uses gender, or derives it from B's role label).
            var def = (window.paNCDefaultRole ? paNCDefaultRole(opts, b, pr.type) : opts[0]);
            return '<div class="ftree-nc-row" data-a="' + esc(pr.a) + '" data-b="' + esc(pr.b) + '">'
                + '<div class="ftree-nc-row-names">' + esc(a.name || pr.a) + ' &rarr; ' + esc(b.name || pr.b) + '</div>'
                + '<div class="ftree-nc-row-ctl"><select class="ftree-nc-sel">'
                + opts.map(function (o) { return '<option' + (o === def ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('')
                + '</select><button type="button" class="td-resend" onclick="window.paTreeNCListConfirm(this)">Confirm</button></div></div>';
        }).join('');
        wrap.innerHTML = '<div class="ftree-nc-q"><b>Relationships to confirm</b> &nbsp;' + pairs.length + '</div>' + rows
            + '<div class="ftree-nc-actions"><button type="button" class="td-resend" onclick="window.paTreeNCConfirmAllBio()">Confirm all as Biological</button>'
            + '<button type="button" class="ftree-nc-later" onclick="document.getElementById(\'ftreeNCList\').remove()">Close</button></div>';
        document.body.appendChild(wrap);
        wrap.style.left = '50%'; wrap.style.top = '120px';
        wrap.style.transform = 'translateX(-50%)';
        wrap.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var btn = e.target.closest('.ftree-nc-row') && e.target.closest('.ftree-nc-row').querySelector('button'); if (btn) btn.click(); } });
    };
    window.paTreeNCListConfirm = function (btn) {
        var row = btn.closest('.ftree-nc-row');
        var role = row.querySelector('.ftree-nc-sel').value;
        confirmPair(row.getAttribute('data-a'), row.getAttribute('data-b'), role);
        row.remove();
        var list = document.getElementById('ftreeNCList');
        if (list && !list.querySelector('.ftree-nc-row')) list.remove();
    };
    window.paTreeNCConfirmAllBio = function () {
        ncPairs().forEach(function (pr) {
            var opts = (window.paFRLayer2ByLayer1 || {})[({ child: 'Child', parent: 'Parent', sibling: 'Sibling', grandchild: 'Extended Family', grandparent: 'Extended Family' })[pr.type]] || [];
            // The role describes B (link a→b: "what b IS to a") — shared
            // helper picks the Biological option by gender or role label.
            var bio = window.paNCDefaultRole ? paNCDefaultRole(opts, byId(pr.b), pr.type) : (opts[0] || 'Biological Relative');
            confirmPair(pr.a, pr.b, bio);
        });
        var list = document.getElementById('ftreeNCList'); if (list) list.remove();
    };
    // Shared confirm core — removes the flag both sides (confirmation
    // REMOVES, never adds), refreshes every projection.
    function confirmPair(aId, bId, role) {
        // Shared core lives in _shared.js (paConfirmNCPair) — same state
        // change no matter which surface confirmed. Here: only the tree's
        // visual extras (marker fade + remount).
        var mk = document.querySelector('[data-nc-marker="' + aId + '|' + bId + '"], [data-nc-marker="' + bId + '|' + aId + '"]');
        if (mk) { mk.style.transition = 'opacity 0.2s ease-out'; mk.style.opacity = '0'; }
        if (window.paConfirmNCPair) paConfirmNCPair(aId, bId, role);
        // QA 2026-08-10 #6: refresh the counter IMMEDIATELY — it used to
        // keep the stale number until the next full re-render.
        try { window.paUpdateNCCounter && paUpdateNCCounter(); } catch (e) {}
        setTimeout(function () {
            try { window.paFamilyTreeMount && paFamilyTreeMount(window.__paTreeFocusId || 'sj'); } catch (e) {}
        }, 220);
    }
    window.paTreeConfirmNC = function (aId, bId) {
        var pop = document.getElementById('ftreeNCPopover');
        var sel = pop && pop.querySelector('input[name="ncRole"]:checked');
        if (!sel) return;
        var role = sel.value;
        var a = byId(aId), b = byId(bId); if (!a || !b) return;
        (a.relationships || []).forEach(function (r) {
            if (r.toId !== bId || !r.needsClarification) return;
            delete r.needsClarification; r.specificRole = role;
        });
        (b.relationships || []).forEach(function (r) {
            if (r.toId !== aId || !r.needsClarification) return;
            delete r.needsClarification;
            try {
                var inv = window.paComputeInverseRel && paComputeInverseRel(L1_OF_TYPE[r.type] || '', role, a.gender || 'female');
                if (inv && inv.specificRole) r.specificRole = inv.specificRole;
            } catch (e) {}
        });
        pop.remove();
        try { window.paRelationshipEngine && paRelationshipEngine(); } catch (e) {}
        try { window.paUpdateFamilyHeaderStats && paUpdateFamilyHeaderStats(); } catch (e) {}
        try { window.paSavePeople && paSavePeople(); } catch (e) {}
        var anchor = window.__paTreeFocusId || 'sj';
        try { window.paFamilyTreeMount && paFamilyTreeMount(anchor); } catch (e) {}
        if (typeof window.showToast === 'function') showToast('Relationship confirmed: ' + role);
    };
    // Draw NC links after every line render.
    var origRender = window.paRenderTreeLines;
    if (typeof origRender === 'function') {
        window.paRenderTreeLines = function (layout) {
            origRender(layout);
            try { window.paDrawNCLinks(); } catch (e) {}
        };
    }
})();

