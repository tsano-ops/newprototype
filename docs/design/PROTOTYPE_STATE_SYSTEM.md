# PlanAfter Prototype — Единна работеща система (PA State)

**Дата:** 2026-07-06 · **Статус:** ОДОБРЕН (Violetka 2026-07-07 "действай") · **Фаза 1: ГОТОВА 2026-07-07**
**Цел:** прототипът (46 страници) да се държи като ЕДНО живо приложение: всяка промяна се вижда навсякъде, всяка персона вижда своя свят.

---

## 1. Какво вече имаме (одит 2026-07-06)

| Механизъм | Къде | Какво прави | Обхват |
|---|---|---|---|
| `peopleStore` | `_data/peopleStore.js` | Всички хора (Sarah `sj`, John `jj`, Emma `em`… 20+) | 10+ страници ✅ |
| `entriesStore` | `_data/entriesStore.js` | Всички document entries | profile/vault/assets/print ✅ |
| `persistence.js` | `_data/` | `paLoadAll()` / `paAutoSave()` (debounce 500ms) | двата store-а ✅ |
| `paAssetsState` | `_shared.js` | Favorite/Archive/Delete: record ↔ tile мост | assets само |
| `planOwnerPhoto` | `_shared.js` | Аватар синхрон навсякъде | ✅ |
| `paLedger` + `paViewer` | **само settings.html** | Billing edges, персони, cross-tab `storage` event | ⚠️ остров |
| `setAccountState` (16 състояния) | **само settings.html** | План/статус машината + стрип гами + Account Health | ⚠️ остров |
| `navigateTo()` | `_shared.js` | Навигация | ✅ |

## 2. Разкъсванията (защо не е "една система")

1. **Account state живее само в Settings.** Смениш "Payment Failed" → стрипът в Settings става червен, но dashboard/vault/family стриповете си остават стари. Cross-tab listener има само settings.html.
2. **Header/sidebar са копирани 46 пъти** — "Sarah Johnson" е hardcoded в dropdown-а на всяка страница вместо от `peopleStore`.
3. **Мъртви числа**: family.html аналитиката (2 spouse / 3 children / 2 parents…) е hardcoded — добавиш човек в peopleStore, числата не мърдат. Същото за family-tree "7/11 members".
4. **Account Health** (settings) ползва демо факти вместо реалните stores — Will компонентът не гледа `paWillDocState`, документите не гледат `entriesStore`.
5. **Tasks нямат персистенция** — completed/dismissed/custom не се пазят никъде.
6. **Персоните не влизат никъде** — "Viewing As John/Robert" сменя само Subscription карата; останалата платформа винаги е Sarah. accounts/ пакетът (13-те типа) е несвързан storyboard.
7. **Фрагментирани снимкови ключове** (4 localStorage ключа за аватара, legacy + нов).

## 3. Дизайнът: `window.PA` — един гръбнак в `_shared.js`

Никакви нови технологии — обобщаваме ВЕЧЕ доказаните механики (paAssetsState модела + storage events + hydrate-функциите):

```
PA = {
  viewer,            // кой гледа: 'sarah' | 'john' | 'robert' | 'emma' | … (от paViewer)
  account,           // 16-те състояния: план, платец, seats, grace… (от setAccountState)
  people,            // = peopleStore (без промяна)
  entries,           // = entriesStore (без промяна)
  recordState,       // = paAssetsState, обобщен: assets / persons / liabilities
  ledger,            // = paLedger (billing edges + events)
  tasks,             // НОВО: planafter:tasks:v1 { completed[], dismissed[], custom[] }
  subscribe(fn),     // pub/sub: страницата регистрира hydrator (като hydrateAllTiles)
  set(path, value)   // запис → localStorage → storage event → всички табове/страници
}
```

**Механика (3 правила):**
1. Всеки факт живее на ЕДНО място (store) с ключ `planafter:*`; страниците са само изгледи.
2. Всяка страница при load: `PA.hydrate()` → рендира header, sidebar, стрип, числа от stores.
3. Глобален `storage` listener в `_shared.js` (не само settings) → промяна в един таб се вижда ЖИВО във всички.

**Демо магията, която това отключва:** отваряш Settings в един прозорец и Dashboard в друг → сменяш "Payment Failed" → стрипът на Dashboard почервенява пред очите ти. Влизаш като John → цялата платформа е неговият свят.

## 4. Фазите

| Фаза | Какво | Ефект |
|---|---|---|
| **1. Гръбнакът** ✅ 2026-07-07 | `window.PA` в `_shared.js` (края на файла): `PA.STRIP` (16 състояния: текстове + гами, вкл. seat/gifted за Фаза 5), `PA.accountState()` / `PA.setAccountState()` (ключ `planafter:accountState:v1`), `PA.applyStrip()` (пренаписва всеки generic `.plan-strip`; settings-овите id-ти стрипове остават на страницата), глобален `storage` listener → live cross-tab. Settings: `setAccountState` персистира през PA (seat/gifted се пропускат — те са viewer изгледи), `paApplyViewer` sarah default чете PA, hydrate при load наглася състояние + picker label. `.plan-strip-btn.is-cta` CSS премести в `_shared.css` (free CTA pill работи навсякъде). Проверено: Settings→grace → Dashboard стрип червен; free → Vault стрип navy с бял Start pill; връщане в Settings → picker "Free — No Plan" + health "Just Starting". | Едно състояние — една платформа ✅ |
| **2. Един header/sidebar** | Име, аватар, dropdown, Plans Shared With Me — рендирани от PA (маха 46-те hardcoded "Sarah Johnson") | Един източник на истина за рамката |
| **3. Живи числа** | family.html аналитика от peopleStore; vault/dashboard числа от entriesStore; **Account Health от реалните stores** (will → paWillDocState, docs → entriesStore, tasks → PA.tasks) | Нищо мъртво на екрана |
| **4. Tasks персистенция** | `planafter:tasks:v1` — completed/dismissed/custom, reminders dismissed | Tasks стават истински |
| **5. Персонални журнита** | accounts/ хъбът става входна врата: "Enter as John" → PA.viewer=jj → sidebar секциите по роля, заключени модули, Plans Shared With Me, Subscription му показва seat-а | 13-те акаунт-типа стават ЖИВИ, не storyboard |
| **6. Хигиена** | Снимковите ключове → един; всички href → navigateTo; изчистване на legacy ключове | Без дългове |

## 5. Правила при изпълнение
- Никакви нови визуални елементи — само свързване на съществуващите канони.
- Всяка фаза = отделен commit + запис тук; двете копия огледални.
- Регресионен чек след всяка фаза: dashboard / profile / family / assets / vault / settings на desktop + 390px.
- Demo инструментите (Viewing As / Account State picker) остават видимо "наши" (dashed chip) — но вече управляват цялата платформа.

---
*Следваща стъпка: одобрение на фазите от Violetka → почваме с Фаза 1.*
