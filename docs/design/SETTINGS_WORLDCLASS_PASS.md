# Settings — World-Class Pass (работна карта)

**Старт:** 2026-07-07 · **Задача (Violetka):** „да минем всяко едно нещо в Settings и да го подобрим + да направим екраните за всяка една функционалност — на световни стандарти".

**Методът:** карта по карта, entry по entry. За всяко: (1) подобрение на самото entry, (2) истински ЕКРАН за функцията му — върху **Settings Flow Screen** канона (KYC шасито, вж. DESIGN_SYSTEM_LIVE v21.53). Попъп остава САМО за потвърждения (destructive canon) — никога за многостъпков поток.

Статуси: ✅ готово · 🔨 в работа · ⬜ чака · 💬 чака решение от Violetka

---

## Карта 1 — Account & Profile Verification
| Entry | Състояние | Екран за строене |
|---|---|---|
| Profile & Legal Context | ✅ богато (полета + jurisdiction note + My Profile) | — |
| Language | ✅ | — (i18n слой е извън прототипа) |
| Contact Information | ✅ inline edit + Make Primary + OTP | ⬜ Смяна на login e-mail = double-confirm екран (код на СТАРИЯ + код на НОВИЯ адрес) на flow шасито |
| Identity Verification | ✅ реалните KYC екрани (profile.html#verify, v21.49) | — |
| Password | ✅ registration-identical + strength | — |
| Your Data | попъп с парола + typed DELETE | ⬜ **Export** flow екран (стъпка 1 избор формат/обхват → стъпка 2 step-up auth → стъпка 3 "готово до 24ч") · ⬜ **Delete Account** flow екран (1. какво губиш/кой е засегнат → 2. парола → 3. typed DELETE + 14-дневен grace) |

## Карта 2 — Security
| Entry | Състояние | Екран за строене |
|---|---|---|
| Two-Factor Authentication | ✅ **4 метода = 4 истински flow екрана** (2026-07-07): Authenticator (QR→verify→backup codes), SMS (номер→код), Passkey (create→device wait), Security Key (insert→touch) | — |
| Devices & Active Sessions | viewrows + Revoke | ⬜ пълен Devices екран: карта на устройство (тип, локация, последно активно, browser), Revoke с потвърждение, Revoke All flow |
| Account Recovery | ✅ Backup Codes = flow екран (2026-07-07) | ⬜ Recovery e-mail/phone смяна (OTP flow) · ⬜ Security Questions setup екран |
| Security Alerts | ✅ функционално (канали per alert + Test) | — |
| Session Timeout | ✅ | — |
| Advisor (Security Key chip) | stub | ⬜ води към Security Key flow екрана (готов — само пренасочване) |

## Карта 3 — Legacy Mode Activation & Roles
| Entry | Състояние | Екран за строене |
|---|---|---|
| Legacy Mode (locked pad) | ✅ + Become a Plan Owner | — |
| Plan Activation Method | ✅ богато (Executor/DMS + preview) | ⬜ „I'm alive" check preview като екран (сега popup preview) |
| Your Data After Death | директива + Record stub | ⬜ Record = запис в Consent History с дата/версия (мини-екран или разписка) |
| Trusted Contacts & Roles | ✅ roster + search | 💬 Executor Primary/Backup (Matrix П6) |
| What They Can See | ✅ | — |

## Карта 4 — Subscription & Billing
| Entry | Състояние | Екран за строене |
|---|---|---|
| Current Plan (17 състояния) | ✅ Matrix канон + PA гръбнак | 💬 Downgrade поток (Matrix П2: feature-loss confirm + Vault-over-limit + Pending Downgrade) |
| Change Plan / Take Over | wizard + payment overlay | ⬜ на flow шасито (сега e отделен overlay — уеднаквяване) |
| People You Pay For | ✅ per state | 💬 Family Split (Matrix П3) |
| Gifting | попъп | ⬜ Gift flow екран (кой → план/период → съобщение → плащане) |
| Payment Methods | Add Card/SEPA/PayPal = stubs | ⬜ Add Card екран (Stripe-стил полета) · ⬜ SEPA (IBAN + мандат текст) |
| Billing Details | ✅ Stripe-модел (Personal/Company + VAT) | — |
| Billing History | ✅ invoice.html на doc-preview шасито | — |
| Referrals & Credits | ✅ | — |

## Карта 5 — Preferences & Communication
| Entry | Състояние | Екран за строене |
|---|---|---|
| Notifications | ✅ канали × честота × типове + email preview | — |
| Billing & Renewal Notices | ✅ Always-on списък | — |
| Accessibility | ✅ | — |
| AI Preferences | ✅ consent-first toggles | — |

## Карта 6 — Support
| Entry | Състояние | Екран за строене |
|---|---|---|
| Help Center | 4 статии = stubs | ⬜ Article екран на doc-preview шасито (като invoice.html) — 4-те статии с истинско съдържание |
| Support Tickets | ✅ функционално (submit + списък) | ⬜ Ticket detail изглед (нишка от отговори) |
| Ask & Give Feedback | ✅ NPS + чат фокус | — |
| Professional Services | ✅ → marketplace | — |

## Карта 7 — Legal & Compliance
| Entry | Състояние | Екран за строене |
|---|---|---|
| Policies (ToS/Privacy/Cookie/Subprocessors) | stubs | ⬜ Policy документи на doc-preview шасито (версия + changelog отстрани) |
| GDPR права (Art. 15-21) | stubs | ⬜ Request flow екран (тип заявка → потвърждение → 30-дневен срок) |
| Consent History | pad + Download stub | ⬜ Consent History екран (времева линия на съгласията) |
| Audit Log | Export stub | ⬜ **Audit Log екран** — пълната времева линия на акаунт събитията (търсене + филтър + CSV) |

## Карта 8 — Log Out
✅ двата варианта (това устройство / всички) с каноничния попъп. — нищо за строене.

---

## Ред на работа (предложение)
1. ✅ **Flow Screen двигател + 2FA (4 метода) + Backup Codes** — направено 2026-07-07
2. Карта 1: Delete Account + Export Data flow екрани
3. Карта 2: Devices екран + Recovery смени + Security Questions
4. Карта 7: Audit Log екран + Policy документи (doc-preview) + Consent History
5. Карта 6: Help Center статии (doc-preview) + Ticket detail
6. Карта 4: Gift flow + Add Card/SEPA + (💬 downgrade след решение 2.0)
7. Карта 3: Alive-check preview екран + директива разписка
8. Matrix пропуски П1-П8 (вж. MATRIX_GAP_AUDIT.md) — след потвърждение

**Открити въпроси за Violetka:** Matrix 1.0/2.0/4.0/5.0 (вж. MATRIX_GAP_AUDIT.md) + Executor Primary/Backup + Family Split.
