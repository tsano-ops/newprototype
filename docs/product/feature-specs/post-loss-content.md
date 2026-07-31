# Post-Loss Support — steps, articles and resources (content layer)

Status: **DATA LAYER + BROWSE UI BUILT 2026-07-30** — awaiting review.
Spec: `docs/spec/3_post_loss_support.md` §6.5 (Grief Support Directory) and §6.6 (Support &
Guidance step systems · Care Plan tab).

## Where the content comes from

The Content Matrix spreadsheet (one sheet per support system) is already exported into the repo:

| Sheet | File | Language |
|---|---|---|
| Emotional Support | `docs/spec/post-loss/CM_Emotional_Support.csv` | EN |
| Practical Support | `docs/spec/post-loss/CM_Practical_Support.csv` | BG |
| Legal & Admin Support | `docs/spec/post-loss/CM_Legal_and_Admin_Support.csv` | BG |
| Special cases / timing notes | `docs/spec/post-loss/CM_Sheet2.csv` | EN |

All three sheets share one shape: a **section** heading, a column header row, then **steps**
(Step · Timing · Instructions · Loss Type Primary/Secondary · Context) each followed by its
**article topics**.

## What was built

**1. `docs/spec/post-loss/build_content.py`** — parser. Run it after any re-export:

```bash
python3 docs/spec/post-loss/build_content.py
```

**2. `_data/postLossContent.js`** — generated data layer (never edited by hand):

```
window.PA_POSTLOSS[system] = { label, lang, sections: [ { title, steps: [ {
    title, timing, instructions, lossPrimary[], lossSecondary[], context[],
    articles: [ { title, lossPrimary[], context[] } ] } ] } ] }
window.PA_POSTLOSS_CODES = { lossTypes, contexts }   // LP/LC/LPA/LS/LI/LM/LPT/LO · TR/AN/SO/ID/FA/PR/CH/SP
```

Parsed totals — verified in the browser, not estimated:

| System | Sections | Steps | Article topics |
|---|---:|---:|---:|
| Emotional Support | 11 | 42 | 200 |
| Practical Support | 5 | 20 | 81 |
| Legal & Administrative Support | 10 | 138 | 0 |
| **Total** | **26** | **200** | **281** |

**Legal & Admin has 0 articles because the source sheet's "Article Topics" column is empty** —
every legal step carries a long `Instructions` text instead. That is the export as it stands, not a
parser gap.

**3. `_data/postLossUI.js` + `.pl-*` styles** — the Support & Guidance browser, rendered into
`post-loss-directory.html` (Browse mode) where 12 hardcoded demo cards used to be.

Three collapsed levels, so 200 steps stay calm (§6.5.6 "the category grid must feel calm and
readable"):

- **system** — reuses the page's own `.browse-section` card + accent dot, with a real count
- **section** — row + step/article count, canonical 8×4 drop-arrow chevron (asset swap, never a rotate)
- **step** — status dot + title + phase line (`First hours / days · 16 articles`) per §6.6.3.2;
  opening one flips Pending → **Active** (§6.6.3.3), and reveals its loss-type / context chips,
  its instructions, and its article topics — each linking to `post-loss-article.html?title=…`

## Open / next

- **Language.** Practical and Legal content is Bulgarian in the export; the prototype UI is English.
  Translation is a content decision, not a build one — flagging, not inventing.
- **Article pages.** Article rows link to `post-loss-article.html` with the topic as a parameter;
  that page still renders its demo article. Wiring the real topic → article body needs article
  copy, which the matrices do not contain (they list topics only).
- **Care Plan tab** (§6.6.1–6.6.5): the same steps, grouped by support type inside a person record,
  with the ⋯ action menu (Mark as done · Pin · Remove from plan · Assign · Add reminder), the
  Pending/Active/Done states and the Add New Entry flow. Not started.
- **Guided mode** (§6.5.5) still shows the hardcoded single-resource card; it should draw from the
  same data, filtered by loss type + phase.
