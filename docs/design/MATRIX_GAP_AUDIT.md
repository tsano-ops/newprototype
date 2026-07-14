# Matrix Gap Audit — какво от Матрицата още не е в прототипа

**Дата:** 2026-07-07 · Сверено: `PlanAfter_Accounts_Roles_BPlans_Matrix (4).xlsx` (12 листа) срещу Settings/прототипа.

## ✅ Покрито (без действие)
- Лист 1 Account types: 15 състояния в демото (Self E/P, Family E/P, Sponsored by Company ×5, by Family Member ×2, Gift, Grace, Free, Invited, Legacy) + имената 1:1
- Лист 1b Pricing: цени, seats min 2, "+€50/€100 per extra seat", VAT excl. ✓
- Лист 2c: Upgrade/Take-Over/Join Family/Handover/Cancel/Close/Gift/Legacy €12/Become a PlanOwner — всичките в MGMT ✓
- Лист 3c: 2 от 3 split сценария живи (доброволен take-over; платецът спира един member) ✓
- Лист 4: Active/Sponsored/Payment Failed+Grace/Free/Legacy ✓
- Основните нотификации: payment failed banner, invoice, gift/role/sponsorship-ending имейли ✓

## ❌ Пропуски (по приоритет)

### П1 — Липсващи lifecycle състояния (лист 4)
| Състояние | Какво е | Демо стойност |
|---|---|---|
| **Ending Sponsorship — Requires Take-Over** | Спонсорството изтича, планът чака take-over | ВИСОК — това е ключовият B2B2C момент (modal + email по лист 4b) |
| **Pending Downgrade** | Заявен downgrade, чака renewal | ВИСОК — върви с П2 |
| **Cancelled** (active until period end) | Отказан, работи до края на периода | СРЕДЕН |
| **Pending Activation** (gift 30 дни) / **Expired** | Неизкупен подарък / изтекъл | СРЕДЕН |
| **Promo Period** | Промо код акаунт | НИСЪК (открит въпрос 4.0) |

### П2 — Downgrade потокът изобщо липсва (лист 3 + 3b)
Change Plan има само upgrade посока. Матрицата иска: **Confirm feature loss** (кои функции се заключват: Will&Legal extra, ZK Vault, storage) + **блокиране при Vault над лимита** ("Pending Downgrade" + подкана да освободи място) + конфликтът immediate/at-renewal (открит въпрос 2.0 — да решиш).

### П3 — Family Split (лист 2c + 3c)
Няма "Family Split (separate the accounts)" в MGMT на family състоянията. Плюс третия split сценарий: платецът спира ВСИЧКИ — всеки член получава индивидуален take-over.

### П4 — Sponsored by PlanOwner (лист 1 + 2d)
Четвъртият sponsored подтип — човек (не family member, не компания) покрива чужд план БЕЗСРОЧНО (≠ Gift, който е с период). Липсва като recipient състояние.

### П5 — Vault лимит edge cases (лист 3b)
80% proactive banner ("almost out — upgrade") и 100% block при upload. Storage баровете ги имаме — предупредителните състояния не.

### П6 — Executor Primary/Backup (лист 2b)
Roster-ът не различава Primary/Backup executor (типовете от матрицата). Малка промяна в person реда.

### П7 — Billing цикъл monthly OR annual (resolved в лист 5)
Демото показва само годишно. Матрицата казва: и двете. Нужен е cycle избор в pricing/billing.

### П8 — Нотификации (лист 4b)
Липсват: renewal upcoming (45d + 1d), trial ending, upgrade/downgrade confirmed, anniversary. Sponsorship-ending е имейл, но матрицата иска и MODAL.

## Открити въпроси от листа 5 за ВИОЛЕТКА (не за билд)
- 1.0 Essential vs Basic (ползваме Essential — потвърди)
- 2.0 Downgrade: immediate или at renewal
- 4.0 Promo Coded: тип акаунт или само отстъпка
- 5.0 Closure recoverable vs пълно изтриване + retention
