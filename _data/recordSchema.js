/* ============================================================================
   PA RECORD SCHEMA — single source of truth for record CREATION
   Violetka 2026-07-30. Feeds:
     • the Add-Record scope resolver (Category / Subcategory dropdowns)
     • Quick Add   = the FIRST card ("Basic Info") of a record
     • Full Setup  = every card, one per wizard step
   Content sources (never invented here):
     • Taxonomy → docs/spec/my_plan_taxonomy.md (mirrored 1:1 by assets.html)
     • Bank Accounts field set, tooltips, placeholders, card blurbs →
       docs/spec/asset-records/3.1.2.1.1. Bank Accounts.txt
     • Family Layer-2 roles → LSC_EDIT_LAYER2_FAMILY (_shared.js)
     • Network groups → NETWORK_SUBCATEGORIES (_data/peopleDirectory.js)
   Leaves without their own spec transcribed yet fall back to a per-category
   generic card set (marked GENERIC below) — same shape, so the modal and the
   record page keep working while the remaining 15 leaf specs are transcribed.
   ========================================================================= */
(function () {
    'use strict';

    /* ── Currencies — spec: EUR always first, then BGN, then alphabetical ── */
    var CURRENCIES = ['EUR', 'BGN', 'AUD', 'CAD', 'CHF', 'CNY', 'CZK', 'DKK',
        'GBP', 'HUF', 'JPY', 'NOK', 'PLN', 'RON', 'RSD', 'SEK', 'TRY', 'USD', 'Other'];

    /* ── Where documents live when not uploaded (spec: Ownership card) ── */
    var DOC_LOCATIONS = ['Physical Archive', 'Personal Safe', 'Bank Deposit Box',
        'Brokerage Firm', 'Notary / Lawyer Office', 'Cloud / Online Storage', 'Other'];

    var OWNERSHIP_TYPES = ['Sole', 'Joint', 'Trust', 'Company', 'Other'];

    /* ========================== A S S E T S ============================== */
    var ASSETS = {
        'Financial Accounts & Instruments': ['Bank Accounts', 'Investments', 'Retirement Accounts', 'Life Insurance', 'Cash at Home / Safe', 'Other'],
        'Crypto & Blockchain': ['Hot Wallets', 'Cold Wallets / Hardware Wallets', 'Exchange Accounts', 'NFT Collections', 'DeFi Accounts / Staking / Smart Contracts', 'Other'],
        'Real Estate': ['Residential', 'Commercial', 'Industrial', 'Land / Agriculture', 'Other'],
        'Vehicles': ['Car', 'Motorcycle / Scooter', 'Truck / SUV', 'RV / Camper', 'Boat / Yacht', 'Bicycle / E-bike', 'Aircraft', 'Other'],
        'Digital & Online': ['Domains', 'Loyalty Points & Gift Cards', 'In-app Credits', 'Online Accounts', 'Other'],
        'Personal Property': ['Electronics', 'Jewelry', 'Art & Antiques', 'Collectibles / Memorabilia', 'Sentimental Items & Heirlooms', 'Furniture & Household Items', 'Other'],
        'Business Interests': ['Private Company Shares & Equity', 'Convertible Instruments & Equity', 'Business Loans & Commercial Receivables', 'Partnerships', 'Joint Ventures', 'Self-Employed & Freelance Work', 'Other'],
        'Intellectual Property': ['Patent', 'Trademark', 'Copyright', 'Trade Secret', 'Other'],
        'Other': ['Other']
    };

    var LIABILITIES = {
        'Financial Debts and Loans': ['Mortgage', 'Consumer / Personal Loan', 'Business Loan', 'Credit Card Debt', 'Leasing Agreement', 'Private Loan', 'Lines of Credit', 'Co-signed Loans or Guarantees', 'Other Financial Liability'],
        'Outstanding Bills & Ongoing Expenses': ['Medical Bills', 'Utility Bills', 'Rent', 'Subscriptions & Memberships', 'Insurance Payments', 'Elder or Home Care Services', 'Service Provider Fees', 'Other Recurring or Unpaid Expenses'],
        'Legal & Tax Liabilities': ['Unpaid Taxes', 'Tax Repayment Plans', 'Court Judgments and Fines', 'Alimony or Child Support', 'Liens, Seizures or Freeze Orders', 'Other Legal Liability'],
        'Other Liabilities': ['Other']
    };

    /* Category colour — matches the tile dot / avatar ring colours in assets.html */
    var CATEGORY_COLOR = {
        'Financial Accounts & Instruments': '#AF52DE',
        'Crypto & Blockchain': '#FF9500',
        'Real Estate': '#34C759',
        'Vehicles': '#007AFF',
        'Digital & Online': '#5856D6',
        'Personal Property': '#FF2D55',
        'Business Interests': '#00C7BE',
        'Intellectual Property': '#FFCC00',
        'Other': '#999999',
        'Financial Debts and Loans': '#FF3B30',
        'Outstanding Bills & Ongoing Expenses': '#FF9500',
        'Legal & Tax Liabilities': '#AF52DE',
        'Other Liabilities': '#999999'
    };

    /* ── Reusable field blocks ───────────────────────────────────────────── */
    function contactField() {
        return { key: 'contact', label: 'Select Contact', type: 'contact',
            caption: 'Link Related People',
            tip: 'Link a person from Me, My Family or My Network who is related to this record.' };
    }
    function notesField(tip) {
        return { key: 'notes', label: 'Add any important information.', type: 'textarea',
            caption: 'Notes & Instructions',
            tip: tip || 'Add any important information your heirs should know about this record.' };
    }
    function moneyField(caption, tip) {
        return { key: 'value', type: 'money', caption: caption || 'Current Balance',
            tip: tip || 'Helps in assessing your overall estate value for better planning. This information is encrypted and optional.' };
    }
    function docsCard() {
        return {
            id: 'documents', title: 'Additional Documents',
            blurb: 'PlanAfter stores digital copies securely in your vault and guides you to keep originals well-ordered outside the platform. Centralising documents this way keeps you organised in daily life and makes retrieval simple when official papers are required.',
            fields: [
                { key: 'docsUpload', type: 'upload', label: 'Upload Documents',
                  caption: 'Drag files here or click to browse' },
                { key: 'docsLocation', label: 'Select Location', type: 'select', options: DOC_LOCATIONS,
                  caption: 'Documents Location',
                  tip: 'If you prefer, write down the location of documents instead of uploading them.' },
                { key: 'docsDetails', label: 'Specific Details', type: 'text',
                  placeholder: 'In the cupboard in the office', caption: 'Specific Details (optional)',
                  tip: 'Please specify the exact location to help your executor or heirs locate it faster when needed.' }
            ]
        };
    }
    function ownershipCard() {
        return {
            id: 'ownership', title: 'Ownership',
            blurb: 'Clear ownership records keep this record organized now and ensure estate shares are calculated correctly later. This clarity avoids disputes and provides reliable guidance when decisions must be made.',
            fields: [
                { key: 'ownershipType', label: 'Select Ownership Type', type: 'select', options: OWNERSHIP_TYPES,
                  caption: 'Ownership Type', required: true,
                  tip: 'Ownership rules directly affect inheritance, access rights, and how smoothly your executor can handle this record in the future.' },
                { key: 'coOwner', label: 'Select Co-Owner', type: 'contact', caption: 'Co-Owner',
                  tip: 'Specify who legally co-owns this asset with you.' },
                { key: 'sharePct', label: '100', type: 'number', caption: 'Percentage of Ownership held by Me (%)',
                  tip: 'Your share of this asset.' },
                { key: 'ownDocsLocation', label: 'Select Location', type: 'select', options: DOC_LOCATIONS,
                  caption: 'Ownership Documents Location',
                  tip: 'If you prefer, write down the location of the ownership documents instead of uploading them.' },
                notesField('Add any additional notes or specific instructions regarding the ownership of this record.')
            ]
        };
    }

    /* ── Bank Accounts — FULLY SPEC'D leaf (the reference implementation) ── */
    function bankAccountCards() {
        return [
            {
                id: 'basic', title: 'Basic Info',
                blurb: 'The details you enter here feed directly into your Net Worth overview, connect to inheritance templates, and ensure executors later see the correct account information in one place.',
                fields: [
                    { key: 'photo', type: 'image', caption: 'Add Specific Image' },
                    { key: 'name', label: 'Item Name', type: 'text', required: true,
                      placeholder: 'Savings Account at Allianz Bank', caption: 'Item Name',
                      tip: 'Give a short, clear name to easily recognize this asset in your inventory. This helps you and your loved ones stay organized.' },
                    { key: 'bankName', label: 'Bank Name', type: 'text', required: true,
                      placeholder: 'Allianz Bank Bulgaria', caption: 'Bank Name',
                      tip: 'Enter the full legal name of the financial institution. This ensures your executor can find and contact the correct entity.' },
                    { key: 'accountType', label: 'Select Account Type', type: 'select', required: true,
                      options: ['Current', 'Savings', 'Joint', 'Other'], caption: 'Account Type',
                      tip: 'Select the account type to clarify its purpose. This is important for legal and tax considerations.' },
                    { key: 'accountNumber', label: 'Account Number', type: 'text',
                      placeholder: 'BG8283749201903', caption: 'IBAN / Account Number',
                      tip: 'Providing it ensures your executor can access or close the account without legal hurdles.' },
                    moneyField('Current Balance'),
                    { type: 'section', label: 'People & Contacts' },
                    { key: 'contact', label: 'Select Contact', type: 'contact', caption: 'Link Related People',
                      tip: 'Add the name of a person related to this account, if applicable — for example your personal banker.' },
                    notesField('Add any important information your heirs should know, such as the purpose of the account or specific instructions for its use.')
                ]
            },
            ownershipCard(),
            {
                id: 'services', title: 'Services',
                blurb: 'Link professional services or advisors. This helps you manage responsibilities during life and gives your family trusted contacts to turn to if support is required.',
                fields: [
                    { key: 'serviceType', label: 'Select Service Type', type: 'select', caption: 'Service Type',
                      options: ['Financial Advisory', 'Tax Preparation', 'Estate Planning', 'Accountant', 'Other'],
                      tip: 'Categorizing services helps organize your financial life, making it easier for you and your loved ones to navigate.' },
                    { key: 'serviceProvider', label: 'Service Provider Name', type: 'text', placeholder: 'KPMG',
                      caption: 'Service Provider Name',
                      tip: 'This information will help your heirs know who to contact for professional advice and a smoother transition.' },
                    { key: 'serviceAccount', label: 'Account Number', type: 'text', placeholder: '29039894092',
                      caption: 'Account Number',
                      tip: 'A quick reference for the account number associated with this service.' },
                    { key: 'serviceContact', label: 'Select Contact', type: 'contact', caption: 'Service Provider Contact',
                      tip: 'Add the name of a service provider related to this account, if applicable.' }
                ]
            },
            docsCard()
        ];
    }

    /* ── GENERIC asset leaves — per-category Basic Info, shared cards ────── */
    function genericAssetBasic(category, sub) {
        var f = [{ key: 'photo', type: 'image', caption: 'Add Specific Image' },
            { key: 'name', label: 'Item Name', type: 'text', required: true, caption: 'Item Name',
              placeholder: sub + ' — short, clear name',
              tip: 'Give a short, clear name to easily recognize this asset in your inventory.' }];

        if (category === 'Real Estate') {
            f.push({ key: 'address', label: 'Full Address', type: 'text', required: true, caption: 'Full Address',
                placeholder: '16 Srebarna St., Sofia 1407, Bulgaria',
                tip: 'The exact address lets your executor identify and access the property without searching.' });
            f.push({ key: 'size', label: 'Size', type: 'text', caption: 'Size (m²) / Plot',
                placeholder: '120 m²', tip: 'Useful for valuation and for tax or inheritance calculations.' });
            f.push(moneyField('Estimated Market Value'));
        } else if (category === 'Vehicles') {
            f.push({ key: 'makeModel', label: 'Make & Model', type: 'text', caption: 'Make & Model',
                placeholder: 'Volvo XC60', tip: 'Identifies the vehicle beyond the name you gave it.' });
            f.push({ key: 'regNumber', label: 'Registration / VIN', type: 'text', caption: 'Registration Number / VIN',
                placeholder: 'CB1234AB', tip: 'The registration or VIN is what authorities and insurers ask for.' });
            f.push(moneyField('Estimated Value'));
        } else if (category === 'Crypto & Blockchain') {
            f.push({ key: 'platform', label: 'Wallet / Exchange Name', type: 'text', caption: 'Wallet / Exchange',
                placeholder: 'Ledger Nano X · Kraken',
                tip: 'Where the holding lives. Your executor needs to know the platform before anything else.' });
            f.push({ key: 'walletRef', label: 'Public Address / Account ID', type: 'text', caption: 'Public Address / Account ID',
                placeholder: 'bc1q… (public address only)',
                tip: 'Public identifiers only. Never store a seed phrase or private key in a record.' });
            f.push({ type: 'callout', label: 'Important!',
                text: 'Never write a seed phrase, private key or password here. Those belong in the Vault, where they are encrypted and released only under your rules.' });
            f.push(moneyField('Estimated Value'));
        } else if (category === 'Business Interests' || category === 'Intellectual Property') {
            f.push({ key: 'entity', label: 'Entity / Registration', type: 'text', caption: 'Entity / Registration Number',
                placeholder: 'Johnson & Johnson Ltd · UK 08234567',
                tip: 'The legal entity or registration number your executor will need to prove the holding.' });
            f.push(moneyField('Estimated Value'));
        } else if (category === 'Digital & Online') {
            f.push({ key: 'platform', label: 'Provider / Platform', type: 'text', caption: 'Provider / Platform',
                placeholder: 'GoDaddy · Google · Apple',
                tip: 'Who holds the account. Credentials themselves belong in the Vault.' });
            f.push(moneyField('Estimated Value'));
        } else {
            f.push({ key: 'heldAt', label: 'Where It Is Held', type: 'text', caption: 'Provider / Institution / Location',
                placeholder: 'Allianz Bank · Home safe · Sofia office',
                tip: 'Where this asset physically or legally sits, so it can actually be found.' });
            f.push(moneyField('Estimated Value'));
        }
        f.push({ type: 'section', label: 'People & Contacts' });
        f.push(contactField());
        f.push(notesField());
        return { id: 'basic', title: 'Basic Info',
            blurb: 'The details you enter here feed directly into your Net Worth overview, connect to inheritance templates, and ensure executors later see the correct information in one place.',
            fields: f };
    }

    function liabilityBasic(category, sub) {
        return {
            id: 'basic', title: 'Basic Info',
            blurb: 'The details you enter here feed into your Net Worth overview and make sure whoever settles your affairs sees what is owed, to whom, and on what schedule.',
            fields: [
                { key: 'photo', type: 'image', caption: 'Add Specific Image' },
                { key: 'name', label: 'Item Name', type: 'text', required: true, caption: 'Item Name',
                  placeholder: sub + ' — short, clear name',
                  tip: 'Give a short, clear name to easily recognize this liability in your inventory.' },
                { key: 'creditor', label: 'Lender / Creditor', type: 'text', required: true, caption: 'Lender / Creditor',
                  placeholder: 'Allianz Bank Bulgaria',
                  tip: 'The full legal name of whoever is owed, so your executor contacts the right entity.' },
                { key: 'accountNumber', label: 'Account / Reference Number', type: 'text',
                  caption: 'Account / Reference Number', placeholder: 'BG8283749201903',
                  tip: 'The reference the creditor uses. Without it, settling takes far longer.' },
                moneyField('Outstanding Balance', 'The amount still owed. It is subtracted from your estate value.'),
                { key: 'monthlyPayment', label: '0', type: 'number', caption: 'Monthly Payment (optional)',
                  tip: 'What leaves your account each month — helps whoever keeps payments running.' },
                { key: 'dueDate', label: 'Select Date', type: 'date', caption: 'Next Payment / Due Date',
                  tip: 'A missed payment can trigger penalties. This date drives reminders.' },
                { type: 'section', label: 'People & Contacts' },
                contactField(),
                notesField('Add anything important — why the debt exists, whether it is insured, who else is liable.')
            ]
        };
    }

    /* ── Card set resolver for assets & liabilities ──────────────────────── */
    function assetCards(kind, category, sub) {
        if (kind === 'liability') return [liabilityBasic(category, sub), ownershipCard(), docsCard()];
        if (category === 'Financial Accounts & Instruments' && sub === 'Bank Accounts') return bankAccountCards();
        return [genericAssetBasic(category, sub), ownershipCard(), docsCard()];
    }

    /* ======================== P E O P L E =============================== */
    /* Family groups = the directory's own grouping (groupFamily in
       _data/peopleDirectory.js). Each maps to the relationship EDGE type
       written on save + the Layer-2 "Specific Role" list from _shared.js. */
    var FAMILY_GROUPS = [
        { label: 'Spouse / Partner',         edge: 'spouse',        layer2: ['Husband', 'Wife', 'Partner (Non-Registered)', 'Civil Partner (Registered)', 'Fiancé / Fiancée'] },
        { label: 'Former Spouse / Partners', edge: 'former-spouse', layer2: ['Ex-Wife', 'Ex-Husband', 'Former Partner'] },
        { label: 'Children',                 edge: 'child',         layer2: ['Biological Son', 'Biological Daughter', 'Step-Son', 'Step-Daughter', 'Adopted Son', 'Adopted Daughter'] },
        { label: 'Parents',                  edge: 'parent',        layer2: ['Biological Mother', 'Biological Father', 'Adoptive Mother', 'Adoptive Father', 'Step-Mother', 'Step-Father'] },
        { label: 'Siblings',                 edge: 'sibling',       layer2: ['Biological Brother', 'Biological Sister', 'Half-Brother', 'Half-Sister', 'Step-Brother', 'Step-Sister'] },
        { label: 'Grandparents',             edge: 'grandparent',   layer2: ['Biological Grandmother', 'Biological Grandfather', 'Step-Grandmother', 'Step-Grandfather', 'Adoptive Grandmother', 'Adoptive Grandfather'] },
        { label: 'Grandchildren',            edge: 'grandchild',    layer2: ['Biological Grandson', 'Biological Granddaughter', 'Step-Grandson', 'Step-Granddaughter', 'Adoptive Grandson', 'Adoptive Granddaughter'] },
        { label: 'Pets',                     edge: 'pet-of',        layer2: ['Dog', 'Cat', 'Bird', 'Parrot', 'Horse', 'Rabbit', 'Hamster', 'Guinea Pig', 'Turtle', 'Fish', 'Snake', 'Lizard', 'Ferret', 'Other'] },
        { label: 'Extended Family',          edge: 'extended',      layer2: ['Aunt', 'Uncle', 'Cousin', 'Niece', 'Nephew', 'Great-Aunt', 'Great-Uncle', 'Great-Niece', 'Great-Nephew', 'Godparent', 'Godchild', 'In-Law (Parent)', 'In-Law (Sibling)', 'In-Law (Child)', 'Step-Aunt', 'Step-Uncle', 'Step-Cousin', 'Foster Parent', 'Foster Child', 'Foster Sibling', 'Other'] }
    ];

    /* Network groups = NETWORK_SUBCATEGORIES (peopleDirectory.js) + the roles
       that belong to each, so the record lands in the right group by DATA and
       not by keyword heuristics. */
    var NETWORK_GROUPS = [
        { label: 'Health Professionals',    layer2: ['Family Doctor / GP', 'Dentist', 'Specialist', 'Surgeon', 'Therapist', 'Psychologist', 'Physiotherapist', 'Nurse', 'Optician', 'Veterinarian', 'Other'] },
        { label: 'Legal Professionals',     layer2: ['Lawyer', 'Solicitor', 'Notary', 'Barrister', 'Attorney', 'Paralegal', 'Other'] },
        { label: 'Financial Professionals', layer2: ['Accountant', 'Financial Advisor', 'Banker', 'Insurance Broker', 'Tax Advisor', 'Wealth Manager', 'Other'] },
        { label: 'Friends',                 layer2: ['Close Friend', 'Friend', 'Neighbour', 'Other'] },
        { label: 'Professional',            layer2: ['Colleague', 'Business Partner', 'Mentor', 'Coach', 'Teacher', 'Consultant', 'Employer', 'Employee', 'Other'] },
        { label: 'Spiritual',               layer2: ['Priest', 'Pastor', 'Rabbi', 'Imam', 'Spiritual Guide', 'Chaplain', 'Other'] },
        { label: 'Other',                   layer2: ['Other'] }
    ];

    function personCards(dir, group) {
        var g = (dir === 'network' ? NETWORK_GROUPS : FAMILY_GROUPS)
            .filter(function (x) { return x.label === group; })[0] || { layer2: ['Other'] };
        var isPet = (dir === 'family' && group === 'Pets');
        var basic = {
            id: 'basic', title: 'Basic Info',
            blurb: isPet
                ? 'A pet record keeps care details in one place — so whoever steps in knows the vet, the routine and who takes over.'
                : 'These details identify the person across your whole plan — in your family tree, in tasks, in what you share and in what is delivered later.',
            fields: [{ key: 'photo', type: 'image', caption: 'Add Profile Image' }]
        };
        if (isPet) {
            basic.fields.push({ key: 'firstName', label: 'Pet Name', type: 'text', required: true, caption: 'Pet Name',
                placeholder: 'Enzo', tip: 'The name you actually call them.' });
            basic.fields.push({ key: 'roleLayer2', label: 'Select Species', type: 'select', required: true,
                options: g.layer2, caption: 'Species', tip: 'Species drives the care fields and the record icon.' });
        } else {
            basic.fields.push({ key: 'firstName', label: 'First Name', type: 'text', required: true, caption: 'First Name',
                placeholder: 'Emma', tip: 'The person\'s given name.' });
            basic.fields.push({ key: 'familyName', label: 'Family Name', type: 'text', required: true, caption: 'Family Name',
                placeholder: 'Johnson', tip: 'The family name, as it appears on documents.' });
            basic.fields.push({ key: 'roleLayer2', label: 'Select Specific Role', type: 'select', required: true,
                options: g.layer2, caption: dir === 'network' ? 'Role / Profession' : 'Specific Role',
                tip: dir === 'network'
                    ? 'The role decides where this contact sits in your network and what they can be asked to do.'
                    : 'The exact relationship — it drives the family tree, inheritance templates and what this person may receive.' });
        }
        /* Date of Birth is REQUIRED (Violetka 2026-07-30) — it drives age,
           birthdays, reminders and the family tree; canonical `* Date of Birth`. */
        basic.fields.push({ key: 'dob', label: 'Select Date', type: 'date', required: true,
            caption: isPet ? 'Date of Birth (or approximate)' : 'Date of Birth',
            tip: 'Used for age, birthdays and reminders. An approximate year is better than nothing.' });
        /* Canonical 3-option Life Status (record.html / lsc-edit-life-status-group):
           Living · Deceased · Unknown. "Unknown" is the honest answer for an old
           relative whose date nobody remembers — it asks for nothing further. */
        basic.fields.push({ key: 'lifeStatus', type: 'radio', options: ['Living', 'Deceased', 'Unknown'],
            caption: 'Life Status', value: 'Living',
            tip: 'Life status changes how the record is shown across the plan and in memorial surfaces.' });

        /* ── DECEASED → the FACTUAL half of the canonical Death Information
           block (record.html `.ei-death-edit`, lines 1621+): Date of Death* →
           Place of Death → Cause of Death (+ Specify when Other) → Burial /
           Cemetery Location → Additional Notes.

           NO empathy callout and NO Post-Loss CTA here (Violetka 2026-07-30):
           creating a record that is already deceased is usually an OLD relative
           — condolences would be wrong. The empathy block belongs to the moment
           the status CHANGES on an existing record (Update Life Status), and to
           a recent loss only. See §"After Save" in the spec.
           Hidden on NETWORK records (canonical `.pa-hide-on-network`).        */
        if (dir !== 'network') {
            basic.fields.push({ key: 'dod', label: 'Select Date', type: 'date', required: true,
                caption: 'Date of Death', showIf: { key: 'lifeStatus', value: 'Deceased' },
                tip: 'The date drives the memorial surfaces, the age at passing and the post-loss steps.' });
            basic.fields.push({ key: 'deathPlace', label: 'Place of Death', type: 'text',
                caption: 'Place of Death', placeholder: 'e.g. Brighton, United Kingdom',
                showIf: { key: 'lifeStatus', value: 'Deceased' },
                tip: 'Where it happened — certificates and registrations ask for it.' });
            basic.fields.push({ key: 'deathCause', label: 'Select Cause', type: 'select',
                caption: 'Cause of Death', showIf: { key: 'lifeStatus', value: 'Deceased' },
                options: ['Natural Causes', 'Illness', 'Accident', 'Heart Failure', 'Unknown', 'Other'],
                tip: 'Only if you want it recorded. It is never required to move forward.' });
            basic.fields.push({ key: 'deathCauseOther', label: 'Specify cause', type: 'text',
                caption: 'Specify Cause', showIf: { key: 'deathCause', value: 'Other' } });
            basic.fields.push({ key: 'burial', label: 'Burial / Cemetery Location', type: 'text',
                caption: 'Burial / Cemetery Location', placeholder: 'e.g. Brighton Borough Cemetery',
                showIf: { key: 'lifeStatus', value: 'Deceased' },
                tip: 'Where they rest, so the family always knows where to go.' });
            basic.fields.push({ key: 'deathNotes', label: 'Record anything that feels meaningful or helpful for the family.',
                type: 'textarea', caption: 'Additional Notes',
                showIf: { key: 'lifeStatus', value: 'Deceased' } });
        }

        var cards = [basic];
        if (isPet) {
            cards.push({
                id: 'care', title: 'Care Details',
                blurb: 'The practical handover: who feeds them, which vet knows their history, and how they are identified if they get lost.',
                fields: [
                    { key: 'breed', label: 'Breed', type: 'text', caption: 'Breed', placeholder: 'Beagle', tip: 'Helps a vet or shelter identify them.' },
                    { key: 'microchip', label: 'Microchip ID', type: 'text', caption: 'Microchip ID', placeholder: '981098100123456', tip: 'The one identifier that survives a lost collar.' },
                    { key: 'vet', label: 'Primary Vet', type: 'text', caption: 'Primary Vet', placeholder: 'Dr. Petrova — Central Vet Clinic', tip: 'Who holds the medical history.' },
                    { key: 'vetPhone', label: 'Vet Phone', type: 'text', caption: 'Vet Phone', placeholder: '+359 88 123 4567', tip: 'A number someone can call the same day.' },
                    { key: 'guardian', label: 'Select Contact', type: 'contact', caption: 'Guardian / Caretaker',
                      tip: 'Who takes over care. This is a real commitment — talk to them first.' }
                ]
            });
        } else {
            cards.push({
                id: 'contact', title: 'Contact Info',
                blurb: 'One reachable channel is what turns a name into a person your executor can actually contact.',
                fields: [
                    { key: 'email', label: 'E-mail', type: 'text', caption: 'E-mail Address', placeholder: 'emma@gmail.com', tip: 'The address this person actually reads.' },
                    { key: 'phone', label: 'Phone Number', type: 'text', caption: 'Phone Number', placeholder: '+44 7700 900111', tip: 'Include the country code so the number works from anywhere.' },
                    { key: 'social', label: 'Profile URL', type: 'text', caption: 'Social Media (optional)', placeholder: 'linkedin.com/in/…', tip: 'Sometimes the only way left to reach someone.' }
                ]
            });
        }
        cards.push({
            id: 'notes', title: 'Notes & Instructions',
            blurb: 'Context that no field captures — history, sensitivities, what you want this person to be told.',
            fields: [notesField('Anything that helps whoever reads this record later understand the relationship.')]
        });
        return cards;
    }

    /* ── Public API ──────────────────────────────────────────────────────── */
    window.PA_SCHEMA = {
        currencies: CURRENCIES,
        assets: ASSETS,
        liabilities: LIABILITIES,
        categoryColor: function (c) { return CATEGORY_COLOR[c] || '#999999'; },
        familyGroups: FAMILY_GROUPS,
        networkGroups: NETWORK_GROUPS,
        assetCards: assetCards,
        personCards: personCards,
        familyGroup: function (label) {
            return FAMILY_GROUPS.filter(function (g) { return g.label === label; })[0] || null;
        }
    };
})();
