#!/usr/bin/env python3
"""
Build _data/postLossContent.js from the three Post-Loss content matrices.

Source (exported from the Content Matrix spreadsheet, one sheet per system):
    CM_Emotional_Support.csv        EN  — Step / Timing / Article Topics / Loss Type / Context
    CM_Practical_Support.csv        BG  — Step / Timing / Task or Article / … / Step ID
    CM_Legal_and_Admin_Support.csv  BG  — No. / Step / Timing / Instructions / Article Topics / …

Shape of the matrices (identical logic in all three):
    • a row whose ONLY filled cell is a title  → SECTION heading
    • the row right after a section  → column header row (Step, Timing, …)
    • a row with a step name        → STEP (starts a new step)
    • following rows with only the article/instruction column filled
                                    → ARTICLES belonging to that step

Run:  python3 docs/spec/post-loss/build_content.py
"""
import csv, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
OUT = os.path.join(ROOT, '_data', 'postLossContent.js')

SYSTEMS = [
    {'key': 'emotional', 'label': 'Emotional Support',            'file': 'CM_Emotional_Support.csv',       'lang': 'en'},
    {'key': 'practical', 'label': 'Practical Support',            'file': 'CM_Practical_Support.csv',       'lang': 'bg'},
    {'key': 'legal',     'label': 'Legal & Administrative Support','file': 'CM_Legal_and_Admin_Support.csv', 'lang': 'bg'},
]

# Loss-type + context codes used across all three sheets
LOSS_TYPES = {
    'ALL': 'Any loss', 'LP': 'Partner / Spouse', 'LC': 'Child', 'LPA': 'Parent',
    'LS': 'Sudden loss', 'LI': 'Loss after illness', 'LM': 'Miscarriage / early loss',
    'LPT': 'Pet', 'LO': 'Other / distant',
}
CONTEXTS = {
    'TR': 'Trauma-aware', 'AN': 'Anxiety / overwhelm', 'SO': 'Social pressure',
    'ID': 'Identity change', 'FA': 'Family responsibility', 'PR': 'Practical',
    'CH': 'Children involved', 'SP': 'Spiritual', 'ENTRY': 'Entry point',
}


def norm(s):
    return re.sub(r'\s+', ' ', (s or '')).strip()


def split_codes(cell):
    cell = norm(cell)
    if not cell or cell == '-':
        return []
    return [c.strip() for c in re.split(r'[,/]', cell) if c.strip() and c.strip() != '-']


def strip_number(title):
    """'1. A 2-minute grounding exercise' → 'A 2-minute grounding exercise'"""
    return re.sub(r'^\s*\d+\s*[.)]\s*', '', title).strip()


SMALL_WORDS = {'and', 'or', 'of', 'the', 'a', 'an', 'to', 'in', 'on', 'for', 'with', 'at', 'by'}

def uncaps(title):
    """No ALL CAPS anywhere in the product (Violetka 2026-07-30).
    'GRIEF & STABILIZATION' → 'Grief & Stabilization';
    'ОРГАНИЗИРАНЕ НА ДОМА…' → sentence case for Bulgarian;
    keeps a leading 'A. ' index prefix."""
    letters = [c for c in title if c.isalpha()]
    if not letters or sum(1 for c in letters if c.isupper()) / len(letters) < 0.8:
        return title                       # not shouting — leave as authored
    m = re.match(r'^([A-Za-zА-Яа-я]\.\s*)(.*)$', title)
    prefix, rest = (m.group(1), m.group(2)) if m else ('', title)
    if re.search(r'[А-Яа-я]', rest):       # Bulgarian → sentence case
        low = rest.lower()
        return prefix + low[:1].upper() + low[1:]
    words = []
    for i, w in enumerate(rest.lower().split(' ')):
        words.append(w if (i > 0 and w in SMALL_WORDS) else (w[:1].upper() + w[1:]))
    return prefix + ' '.join(words)


def parse(path, lang):
    rows = list(csv.reader(open(path, newline='', encoding='utf-8', errors='replace')))
    sections, section, step = [], None, None
    header_cols = None

    for row in rows:
        cells = [norm(c) for c in row]
        if not any(cells):
            continue
        filled = [i for i, c in enumerate(cells) if c]

        # column-header row → learn where each column sits
        if any(c.lower() == 'step' for c in cells):
            header_cols = {}
            for i, c in enumerate(cells):
                cl = c.lower()
                if cl == 'step': header_cols['step'] = i
                elif cl == 'timing': header_cols['timing'] = i
                elif cl.startswith('article') or cl.startswith('task'): header_cols['article'] = i
                elif cl.startswith('instruction'): header_cols['instructions'] = i
                elif 'primary' in cl: header_cols['primary'] = i
                elif 'secondary' in cl: header_cols['secondary'] = i
                elif cl == 'context': header_cols['context'] = i
                elif cl.startswith('step id'): header_cols['stepid'] = i
            continue

        # a single filled cell that is not an article column → section heading
        if len(filled) == 1 and (not header_cols or filled[0] != header_cols.get('article')):
            title = cells[filled[0]]
            # the tag legend at the bottom of each sheet is documentation,
            # not content — stop parsing when we reach it
            if re.search(r'CORE LOSS TYPES|CONTEXT MODIFIERS', title, re.I):
                break
            # the sheet's own title row ("… – CONTENT MATRIX") is not a section
            if re.search(r'CONTENT MATRIX', title, re.I):
                continue
            if len(title) > 2 and not title[0].isdigit():
                section = {'title': uncaps(title), 'steps': []}
                sections.append(section)
                step = None
                continue

        if not header_cols or section is None:
            continue

        def col(name):
            i = header_cols.get(name)
            return cells[i] if i is not None and i < len(cells) else ''

        name = col('step')
        article = col('article')
        instructions = col('instructions')

        if name:                                   # ── new STEP
            step = {
                'title': uncaps(name),
                'timing': col('timing'),
                'instructions': instructions,
                'lossPrimary': split_codes(col('primary')),
                'lossSecondary': split_codes(col('secondary')),
                'context': split_codes(col('context')),
                'articles': [],
            }
            section['steps'].append(step)
            if article:
                step['articles'].append({
                    'title': strip_number(article),
                    'lossPrimary': split_codes(col('primary')),
                    'context': split_codes(col('context')),
                })
            continue

        if step is None:
            continue

        if article:                                # ── ARTICLE under the current step
            step['articles'].append({
                'title': strip_number(article),
                'lossPrimary': split_codes(col('primary')),
                'context': split_codes(col('context')),
            })
        elif instructions:                         # continuation of the step's instructions
            step['instructions'] = norm(step['instructions'] + ' ' + instructions)

    # drop empty sections
    return [s for s in sections if s['steps']]


def main():
    data, stats = {}, []
    for sysdef in SYSTEMS:
        sections = parse(os.path.join(HERE, sysdef['file']), sysdef['lang'])
        steps = sum(len(s['steps']) for s in sections)
        arts = sum(len(st['articles']) for s in sections for st in s['steps'])
        stats.append((sysdef['label'], len(sections), steps, arts))
        data[sysdef['key']] = {
            'label': sysdef['label'],
            'lang': sysdef['lang'],
            'sections': sections,
        }

    body = json.dumps(data, ensure_ascii=False, indent=2)
    js = (
        "/* ============================================================================\n"
        "   POST-LOSS SUPPORT — content matrices (steps · articles · resources)\n"
        "   GENERATED FILE — do not edit by hand.\n"
        "   Source: docs/spec/post-loss/CM_*.csv (exported from the Content Matrix\n"
        "   spreadsheet, one sheet per support system).\n"
        "   Rebuild: python3 docs/spec/post-loss/build_content.py\n"
        "\n"
        "   Shape: PA_POSTLOSS[system] = { label, lang, sections: [ { title,\n"
        "          steps: [ { title, timing, instructions, lossPrimary[],\n"
        "          lossSecondary[], context[], articles: [ { title, lossPrimary[],\n"
        "          context[] } ] } ] } ] }\n"
        "   ========================================================================= */\n"
        "window.PA_POSTLOSS = " + body + ";\n\n"
        "window.PA_POSTLOSS_CODES = " + json.dumps(
            {'lossTypes': LOSS_TYPES, 'contexts': CONTEXTS}, ensure_ascii=False, indent=2) + ";\n"
    )
    open(OUT, 'w', encoding='utf-8').write(js)

    print('wrote', os.path.relpath(OUT, ROOT))
    for label, secs, steps, arts in stats:
        print('  %-32s %2d sections  %3d steps  %4d articles' % (label, secs, steps, arts))


if __name__ == '__main__':
    main()
