# Will  

**WILL SECTION LANDING PAGE STRUCTURE & BEHAVIOR**

Once the user opens the **Will** section from the **My Plan** sidebar menu, the Will page opens.

The page exists to:

  - Give the user two clear entry points into the Will workflow
  - Separate the guided PlanAfter Will creation flow from the uploaded Will management flow
  - Prevent duplicate Will creation through the same paid PlanOwner account
  - Preserve partially completed Will creation progress
  - Route completed or uploaded Wills into the Manage Will area

The Will page contains:

  - Will Header
  - Create Will / Continue Will Creation button
  - Upload Will / Manage Will button

This page acts as the starting point for all Will-related actions.

1.  **\*\*Will Header\*\***

  

The Will Header exists to:

  

● Present the Will as a core legal planning document inside PlanAfter

● Display the current document status and legal completion state

● Anchor jurisdiction, language, beneficiaries, assets, and estate value logic

● Show whether the Will was created inside PlanAfter or uploaded by the user

● Provide a clear readiness snapshot before legal review, signing, or final upload

● Displays:

  

○ Document Status

○ Jurisdiction / Country / State

○ Language

○ Last Updated

○ Number of items included in the Will

○ Total Value

○ Number of Beneficiaries

○ Current Will Source

○ Legal Completion Status

○ Legal Disclaimer

  

From there, continue directly into a Disclaimer that PlanAfter is not a substitute for legal advice.

  

Fields: 

  

**1.1. Back Button Navigation**

  

**Behavior:** When clicked, it triggers a navigation action to return the user to the previous directory, such as Legal Documents, Dashboard, or Estate Plan Overview.

**Icon:** Left-pointing arrow (\<)

**Text:** “Back”

**Style:** Dark gray text, turning to PlanAfter Primary Green on hover

  

**Use Case:**

  - User navigates from Legal Documents to “Will.”
  - User clicks “Back” to return to Legal Documents.
  - User navigates from Estate Plan Overview to “Will.”
  - User clicks “Back” to return to Estate Plan Overview.

  

**1.2. Will Document Icon / Avatar**

  

**States:**

  - Empty document icon when no Will exists yet
  - Draft document icon when a Will is in progress
  - Uploaded document icon when an existing Will has been added
  - Signed / final document icon when legal completion is marked final

  

**Status Dot:**

  - Grey — Not started
  - Yellow — In progress
  - Blue — Draft generated
  - Purple — Ready for legal review
  - Green — Signed / legalised
  - Dark grey — Uploaded existing document
  - Red — Superseded / revoked

  

**1.3. Will Title**

  

**Functionality:** Displays the name prominently in the Will Header Card.

**Default Text:** Will

**Optional Display Logic:**

  - If jurisdiction is selected, display: “Will — \[Jurisdiction\]”
  - If a signed copy exists, display: “Will — Final Copy”

  

**1.4. Breadcrumb Navigation**

  

**Functionality:** Displays the current location within the platform hierarchy.

**Format:** Legal Documents / Will

**Styling:** All text is Gray, separated by a slash 

  

**1.5. Document Status**

  

**Text:** ‘Document Status:’

**Status Options:**

  - Not started
  - In progress
  - Draft generated
  - Ready for legal review
  - Signed / legalised
  - Uploaded existing document
  - Superseded / revoked

  

**Display Logic:** Status is updated automatically based on user actions, uploaded files, or completion steps

**Hover:** “Your Will status shows where this document is in the preparation and legal completion process.”

**System Behavior:**

  - If the user begins the Will guided flow, status changes from “Not started” to “In progress.”
  - If the system generates a draft, status changes to “Draft generated.”
  - If all required sections are complete, status may change to “Ready for legal review.”
  - If a signed copy is uploaded, status changes to “Signed / legalised.”
  - If a newer Will replaces this one, status changes to “Superseded / revoked.”

  

**1.6. Jurisdiction / Country / State**

  

**Text:** ‘Jurisdiction:’

**States:**

  - Not selected
  - Selected jurisdiction

**Display Examples:**

  - Jurisdiction: Not selected
  - Jurisdiction: United Kingdom
  - Jurisdiction: United States / California
  - Jurisdiction: Bulgaria

**Functionality:**

  - Displays the legal jurisdiction used for Will preparation logic
  - May affect document wording, inheritance rules, signing requirements, and legal review prompts

**System Behavior:**

  - If no jurisdiction is selected, show warning state: “Jurisdiction required before legal completion.”
  - If jurisdiction is selected, display the selected country / state clearly in the header.

  

**1.7. Language**

  

**Text:** ‘Language:’

**Display Examples:**

  - Language: English
  - Language: Bulgarian
  - Language: German

**Functionality:**

  - Displays the language currently selected for the Will document
  - Used for document generation, review, and user-facing instructions

  

**1.8. Last Updated**

  

**Text:**’Last Updated:’

**Date Format:** DD, MM, YYYY

**Examples:**

  - Last Updated: Jan 05, 2026
  - Last Updated: Feb 14, 2026

**Functionality:**

  - Displays the most recent update to the Will record
  - Updates when the user changes Will data, uploads a document, generates a draft, or changes legal completion status

  

**1.9. Number of Items in Will**

  

**Text:** ‘Items in Will:’

**Display Examples:**

  - Items in Will: 0
  - Items in Will: 12

**Functionality:**

  - Shows the total number of assets, gifts, or estate items currently included in the Will
  - Read-only projection from the Will contents

  

**1.10. Total Value**

  

**Text:** ‘Total Value:’

**Display Examples:**

  - Total Value: Not calculated
  - Total Value: £250,000
  - Total Value: €475,000
  - Total Value: $1,200,000

**Functionality:**

  - Displays the estimated total value of assets included in the Will
  - Calculated from linked estate items where values are available

**Edge Cases:**

  - If no assets have been added: “Total Value: Not calculated”
  - If some assets are missing values: Show soft warning “Some items do not have values yet.”

  

**1.11. Number of Beneficiaries**

  

**Text:**’Beneficiaries:’

**Display Examples:**

  - Beneficiaries: 0
  - Beneficiaries: 3

**Functionality:**

  - Displays the number of beneficiaries currently named in the Will
  - Pulled from beneficiary assignments inside the Will preparation flow

**System Behavior:** If no beneficiaries are added, show warning state “No beneficiaries added yet.”

  

**1.12. Current Will Source**

  

**Text: ‘**Current Will Source:’

**Source Options:**

  - Created in PlanAfter
  - Uploaded by user
  - Not added yet

**Display Logic:**

  - If the user completes the guided Will flow, display “Created in PlanAfter”
  - If the user uploads an existing Will, display “Uploaded by user”
  - If no Will exists yet, display “Not added yet”

  

**1.13. Legal Completion Status**

  

**Text:** ‘Legal Completion Status:’

**Status Options:**

  - Not completed
  - Requires Legalisation
  - Signed copy uploaded
  - Marked final

**Functionality:**

  - Shows whether the Will is only prepared, ready for signing, signed, or finalized inside PlanAfter
  - Separate from document drafting status

**System Behavior:**

  - Draft generated but unsigned:“Requires Legalisation”
  - Signed file uploaded “Signed copy uploaded”
  - User confirms final version: “Marked final”
  - No completed document exists: “Not completed”

  

**1.14. Legal Disclaimer**

  

**Text:** “IMPORTANT: PlanAfter merely provides a guided process and is not intended to substitute legal advice.”

**Functionality:**

  - Always displayed in the Will Header or directly beneath the header card
  - Must remain visible before legal completion actions
  - Reinforces that PlanAfter provides guidance and document preparation support, not legal advice

  

**1.15. Side Menu of the Will Header Card**

  

**Action Sidebar:** Slim w-\[72px\], Black background, Rounded right edge.

**Icons:**

  - Create / Edit / Continue Will
  - Upload Document
  - Download
  - Share

  

**1.16. Primary Action Buttons**

**1.16.1. Continue / Create Will**

**Button Text Variants:**

  - Create Will
  - Continue Will
  - Review Draft

**Action:** Opens the guided Will preparation flow.

**1.16.2. Upload Existing Will**

**Action:** Allows the user to upload an existing Will document.

System Behavior:

  - Updates Current Will Source to “Uploaded by user”
  - Updates Document Status to “Uploaded existing document”
  - Prompts user to confirm whether this uploaded version should be marked as final

**1.16.3. Download**

**Action:** Generates and downloads a PDF version of the Will record or available draft.

**1.16.4. Share**

**Action:** Opens the standard document-sharing modal for permissions and access management.

  
  

1.  **\*\*Create Will/Continue Will Creation Button\*\***

The first button is state-based. It controls access to the guided PlanAfter Will creation process.

1.  **\*\*State: No Will Started\*\***

**Button Label:** Create Will

**Button State:** Enabled

**Action:** Opens the guided Will creation flow.

**System Behavior:**

  - User clicks “Create Will.”
  - The guided Will creation process opens.
  - Progress is tracked as the user completes each step.
  - If the user has not yet saved or completed any Will creation data, the button remains in this initial state.

1.  **\*\*State: Will Creation Started but Not Finished\*\***

**Button Label:** Continue Will Creation

**Button State:** Enabled

**Action:** Opens the guided Will creation flow from the user’s saved progress.

**Trigger:**

  - User starts the Will creation process.
  - User clicks **Save & Finish Later** before completing the flow.
  - System saves the user’s progress.
  - The button changes from **Create Will** to **Continue Will Creation**.

**System Behavior:**

  - User clicks “Continue Will Creation.”
  - System restores the saved Will creation progress.
  - User continues from the last saved step.
  - No duplicate Will creation flow is started.

1.  **\*\*State: Will Created Through PlanAfter\*\***

**Button Label:** Create Will

**Button State:** Disabled

**Action:** None

**Tooltip / Helper Text:** “A Will has already been created for this PlanOwner. Use Manage Will to view, update, replace, upload, or legalise your Will.”

**System Behavior:**

  - Once the Will has been created through the PlanAfter guided process, the Create Will / Continue Will Creation button becomes disabled.
  - The user can no longer start a second guided Will creation flow from the same account.
  - This prevents non-paying users from repeatedly using the Will creation service through a single paid PlanOwner account.
  - The user is redirected toward the Manage Will flow for all future actions.

1.  **\*\*Disabled Button Logic\*\***

**Purpose:** The disabled state protects the paid Will creation service from repeated use under one paid account.

**Logic:**

  - One completed guided Will creation process is allowed per eligible PlanOwner account.
  - After completion, the Create Will button remains visible but disabled.
  - The user must use **Manage Will** for viewing, updating, replacing, uploading, or legalising the Will.

**Edge Case:**

  - If the user started but did not finish the Will creation flow, the button must not be disabled.
  - It must display **Continue Will Creation** and remain enabled until the guided Will creation process is completed.

**3. Upload Will / Manage Will Button**

The second button is always available as the user’s document management entry point. Before any Will exists through PlanAfter, it appears as **Upload Will**. Once a Will has either been created through PlanAfter or uploaded by the user, it becomes **Manage Will**.

1.  **\*\*State: No PlanAfter Will Created and No Will Uploaded\*\***

**Button Label:** Upload Will

**Button State:** Enabled

**Action:** Opens the Will upload flow.

**Hover:** “Upload an existing Will instead of creating one through PlanAfter.”

**System Behavior:**

  - User can choose to upload an existing Will without using the guided PlanAfter creation process.
  - Uploaded Will is stored inside the Will management area.
  - Once upload is completed, the button changes to **Manage Will**.

1.  **\*\*State: Will Uploaded by User\*\***

**Button Label:** Manage Will

**Button State:** Enabled

**Action:** Opens the Will management area.

**Hover:** “Manage your uploaded Will.”

**System Behavior:**

  - User uploads an existing Will.
  - The uploaded Will is stored inside the Manage Will section.
  - Upload Will button changes to **Manage Will**.
  - User can view, replace, download, legalise, or manage the uploaded Will from this area.

1.  **\*\*State: Will Created Through PlanAfter\*\***

**Button Label:** Manage Will

**Button State:** Enabled

**Action:** Opens the Will management area.

**Hover:** “View, update, replace, upload, or legalise your Will.”

**System Behavior:**

  - User completes the PlanAfter guided Will creation process.
  - Create Will / Continue Will Creation button becomes disabled.
  - Upload Will button changes to **Manage Will**.
  - Manage Will becomes the primary available action for the user.
  - The created Will is accessible from the Manage Will section.

1.  **\*\*Always Enabled Logic\*\***

**Functionality:** Manage Will must always remain available once the page is accessible.

**Logic:**

  - Before a Will exists, the button appears as **Upload Will**.
  - After a Will has been uploaded, the button appears as **Manage Will**.
  - After a Will has been created through PlanAfter, the button appears as **Manage Will**.
  - The user must always have access to a path for managing an existing or uploaded Will.

**Use Case:**

  - User chooses not to create a Will through PlanAfter.
  - User uploads an existing Will instead.
  - Upload Will changes to Manage Will.
  - User returns later and clicks Manage Will to access the uploaded document.

**4. Page Button State Matrix**

|  |  |  |  |  |  |  |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| \*\*Will State\*\* | \*\*First Button Label\*\* | \*\*First Button State\*\* | \*\*First Button Action\*\* | \*\*Second Button Label\*\* | \*\*Second Button State\*\* | \*\*Second Button Action\*\* |
| No Will started | Create Will | Enabled | Opens guided Will creation flow | Upload Will | Enabled | Opens upload flow |
| Will creation started but not finished | Continue Will Creation | Enabled | Opens saved guided flow | Upload Will | Enabled | Opens upload flow |
| Will created through PlanAfter | Create Will | Disabled | None | Manage Will | Enabled | Opens Will management area |
| Will uploaded by user | Create Will | Enabled or disabled according to product rules | Opens guided Will creation flow if allowed | Manage Will | Enabled | Opens Will management area |

**NOTE:**

If the user replaces an uploaded Will with a PlanAfter-created Will, then Create Will may remain enabled until a PlanAfter Will has been completed.

**WILL CREATION PROCESS**

  

Structure: 

  

  - Introduction & Suitability
  - Jurisdiction
  - Personal Details
  - Family & Dependants
  - Estate Snapshot: Assets & Liabilities
  - Executors
  - Guardianship, if applicable
  - Beneficiaries
  - Gifts & Asset Distribution
  - Residual Estate
  - Special Instructions
  - Review & Confirm
  - Generate Will Draft
  - Next Steps / Legalisation Guidance

  
  

1.  **\*\*Introduction & Suitability\*\***

  
  

**1.1. Screen Title**

**Text: “**Create Your Will”

**1.2. Introductory Guidance Text**

*“This process helps you create a draft Will for yourself using information already stored in PlanAfter where possible.*

*Your family situation, assets, liabilities, jurisdiction, and beneficiaries may affect what you can validly leave to others.*

*Some jurisdictions, like Bulgaria, protect close family members through mandatory or reserved inheritance shares.*

*PlanAfter offers informational guidance, not legal advice. For complex estate or family matters, please seek professional legal counsel before relying on this document.”*

**1.3. Primary Button**

**Button Label: “**Start Will Creation”

**Button State:** Enabled

**Action:** Opens the Jurisdiction step.

  

**1.4. Secondary Button**

**Button Label:** Back to Will Overview

**Button State:** Enabled

**Action:** Returns the user to the Will landing page.

**1.5. Legal Disclaimer Checkbox**

  

**Field Type:** Checkbox

**Text:** “I understand that PlanAfter provides informational guidance only and does not provide legal advice.”

**Default State:** Unchecked

**Validation:** Required before continuing.

**Error Message:** “You must confirm this before continuing.”

  
  

1.  **\*\*Jurisdiction Screen\*\***

  

**2.1. Screen Title**

**Text:** Jurisdiction

**2.2. Guidance Text**

**Text:** “Your jurisdiction affects who may inherit, whether any family members have reserved rights, how your Will must be signed, and whether witnesses, notarisation, registration, or other formal steps are needed.”

**2.3. Jurisdiction Field**

  

**Field Label:** Which jurisdiction should this Will be prepared for?

**Field Type:** Dropdown / searchable select

**Options:**

  - Country
  - Country + State / Region, where applicable

**Default State:** Pre-filled if detected from My Profile or asset data.

**Placeholder:** Select jurisdiction

**Validation:** Required.

**Error Message:** “Please select the jurisdiction for this Will.”

**Helper Text:** “This should usually match the country or region whose law you want this Will to follow.”

  

**2.4. Assets in Another Country Field**

  

**Field Label:** Do you own assets in another country?

**Field Type:** Radio buttons

**Options:**

  - Yes
  - No
  - Not sure

**Validation:** Required.

**Conditional Behavior:** If “Yes” or “Not sure” is selected, show cross-border asset warning.

  

**2.5. Real Estate Abroad Field**

  

**Field Label:** Do you own real estate in another country?

**Field Type:** Radio buttons

**Options:**

  - Yes
  - No
  - Not sure

**Validation:** Required.

**Smart Warning:** “Real estate located outside your selected jurisdiction may require separate legal advice or a separate Will.”

  

**2.6. Family or Dependants Abroad Field**

  

**Field Label:** Do you have family members, beneficiaries, or dependants in another country?

**Field Type:** Radio buttons

**Options:**

  - Yes
  - No
  - Not sure

  

**2.7. Will Coverage Field**

  

**Field Label:** Do you want this Will to cover all assets or only assets in this jurisdiction?

**Field Type:** Radio buttons

**Options:**

  - All assets
  - Only assets in this jurisdiction
  - Not sure

  

**Helper Text:** “This may affect whether separate documents are needed for different countries.”

  

**2.8. Continue Button**

  

**Button Label:** Continue

**Button State:** Enabled only once required fields are complete.

**Action:** Saves jurisdiction answers and opens Personal Details.

  

**2.9 Data Layer**

Some data may already be entered from other sections of the platform:

  - My Profile → address
  - My Profile → citizenship / nationality, if available
  - Real Estate → property locations
  - Business → business locations
  - Financial accounts → country, if captured
  - Family members’ locations, if relevant

In such cases, the data is prefilled by the platform and the user must approve each field by clicking a green tick icon. Alternatively, the PlanOwner can edit the information before approving it. 

  

1.  **\*\*Personal Details\*\***

**3.1. Screen Title**

**Text:** Confirm Your Personal Details

**3.2. Identity Verification Status**

**Field Label:** Identity Verification

**Field Type:** Status badge

**Options / States:**

  - Unverified
  - Pending
  - Verified
  - Failed

**Behavior:** The PlanOwner must have a verified identity before proceeding with data extraction.

**If Verified:** Allow user to continue.

**If Unverified:** Show Verify Now button.

**Button Label:** Verify Now

**Action:** Starts identity verification process.

**Blocking Message:** “You must verify your identity before continuing with Will creation.”

  

**3.3. Full Legal Name**

**Field Label:** Full Legal Name

**Field Type:** Read-only text field if identity is verified. Editable field if identity is not verified and user is still completing My Profile

**Source:** My Profile → Essential Info

**Validation:** Required.

**Helper Text:** “Your Will needs to clearly identify you as the person making the Will.”

  

**3.4. Date of Birth**

**Field Label:** Date of Birth

**Field Type:** Read-only date field if identity is verified

**Source:** My Profile → Essential Info

**Display Format:** DD, MM, YYYY

**Validation:** Required.

  

**3.5. Address**

**Field Label:** Current Address

**Field Type:** Confirm / edit address field

**Source:** My Profile → Contact Info

**Validation:** Required.

**Helper Text:** “Using your current address reduces the risk of confusion later.”

  

**3.6. Marital Status**

**Field Label:** Marital Status

**Field Type:** Dropdown

**Options:**

  - Single
  - Married
  - Civil partnership
  - Divorced
  - Widowed
  - Separated
  - Partnered / cohabiting
  - Prefer not to say

**Source:** My Profile → Family & Relationships

**Validation:** Required.

  

**3.7. Children / Dependants Summary**

**Field Label:** Children and Dependants Summary

**Field Type:** Read-only summary card with edit option

**Display:**

  - Biological children: \[number\]
  - Adopted children: \[number\]
  - Step-children: \[number\]
  - Other dependants: \[number\]

**Button Label:** Review Family Records

**Action:** Opens family record review or quick add flow.

**Helper Text:** “Biological, adopted, and step-children are separated because inheritance rights may differ by jurisdiction.”

  
  
  
  

1.  **\*\*Family & Dependents\*\***

**4.1. Screen Title**

**Text:** Review Family & Dependants

**4.2. Guidance Text**

**Text for Bulgaria:** “In Bulgaria, descendants, surviving parents, and a spouse may have reserved inheritance rights. This can limit how much of your estate you can freely leave to others.”

**4.3. Family Review Table**

  

**Field Type:** Table

**Columns:**

  - Name
  - Relationship
  - Age / Adult or Minor
  - Legal Relevance
  - Included in Review
  - Action

  

**4.4. Relationship Options**

**Options:**

  - Spouse
  - Civil partner
  - Partner
  - Child
  - Adopted child
  - Step-child
  - Parent
  - Former spouse
  - Dependant
  - Other family member

**4.5. Legal Relevance Options**

**System Generated States:**

  - Potential reserved heir
  - May be relevant depending on surviving heirs
  - Dependant
  - Not currently flagged
  - Requires legal review

**4.6. Included Status**

**Field Type:** Status badge / toggle

**Options:**

  - Included
  - Not included
  - Needs review

  

**4.7. Add Family Member Button**

**Button Label:** Add Family Member

**Action:** Opens quick add family modal.

  

**4.8. Smart Warning**

**Text Example:**

“You have listed a spouse and two children. In your selected jurisdiction, these people may have protected inheritance rights. If your Will gives most of your estate to someone else, legal review is strongly recommended.”

**4.9. Continue Button**

**Button Label:** Confirm & Continue

**Validation:** User must confirm family review before continuing.

  

1.  **\*\*Estate Snapshot: Assets & Liabilities\*\***

Before asking the user to distribute assets, PlanAfter shows a summary of that which has been already added by the user in the Assets & Liabilities section of My Plan. The user can add/remove the asset or liability and doing so would update the information in the Assets & Liabilities section of My Plan. 

If the user has not yet added any assets or liabilities, the platform guides the user through the process (via quick add form) and again it also stores the recorded information in the Assets & Liabilities section of My Plan. Once the Will is generated and the user updates their Assets & Liabilities from My Plan, a pop-up message informs the user that these changes can affect the generated Will and asks the user if he would like a new Will to be generated to reflect the changes.

**5.1. Screen Title**

**Text:** Review Assets & Liabilities

**5.2. Guidance Text**

**Text:** “Your Will usually deals with assets that form part of your estate. Some assets may pass outside the Will, such as jointly owned property, accounts with named beneficiaries, life insurance proceeds, pension arrangements, or assets held in trust, depending on jurisdiction and account setup.”

**5.3. Assets Table**

  

**Field Type:** Table

**Columns:**

  - Asset name
  - Asset type
  - Estimated value
  - Ownership type
  - Linked liability
  - Jurisdiction
  - Included in Will
  - Action

  

**5.4. Asset Type Options**

**Options:**

  - Financial account
  - Real estate
  - Vehicle
  - Crypto
  - Business interest
  - Intellectual property
  - Personal property
  - Life insurance
  - Retirement account
  - Trust asset
  - Other asset

**5.5. Ownership Type Options**

**Options:**

  - Sole owner
  - Joint owner
  - Beneficiary-designated
  - Trust-held
  - Company-owned
  - Unknown

**5.6. Included in Will Field**

  

**Field Type:** Toggle / status badge

**Options:**

  - Included
  - Excluded
  - May pass outside Will
  - Needs review

  

**5.7. Liabilities Table**

  

**Field Type:** Table

**Columns:**

  - Liability name
  - Liability type
  - Amount owed
  - Linked asset
  - Creditor
  - Included in estate calculation
  - Action

  

**5.8. Liability Type Options**

**Options:**

  - Mortgage
  - Loan
  - Credit card
  - Tax liability
  - Personal debt
  - Business debt
  - Other debt

**5.9. Add Asset Button**

**Button Label:** Add Asset

**Action:** Opens quick add asset form.

  

**5.10. Add Liability Button**

**Button Label:** Add Liability

**Action:** Opens quick add liability form.

  

**5.11. Smart Warnings**

**Examples:**

“You have a real estate asset with a mortgage. Do you want to give the property itself, the net value after debt, or include it in your residual estate?”

“You have life insurance recorded. This may pass according to the named beneficiary on the policy rather than through your Will. Review the policy beneficiary before relying on your Will to distribute it.”

“You have crypto assets recorded. Consider whether your executor will have enough information to locate and administer them without exposing private keys unnecessarily.”

1.  **\*\*Executors\*\***

**6.1. Screen Title**

**Text:** Confirm/ Add Executors

**6.2. Guidance Text**

**Text:** “An executor is responsible for administering your estate and carrying out the instructions in your Will. This may involve collecting assets, paying debts, dealing with tax, distributing property, and communicating with beneficiaries.”

**Practical Warning:** “Choose someone who is trustworthy, organised, likely to survive you, and willing to act. Consider naming a backup executor.”

**6.3. Primary Executor Field**

**Field Label:** Primary Executor

**Field Type:** Person selector

**Source Options:**

  - My Family
  - My Network
  - Professional advisors
  - Trusted contacts
  - Existing PlanAfter Executors
  - Add new person

**Validation:** Required.

  

**6.4. Backup Executor Field**

**Field Label:** Backup Executor

**Field Type:** Person selector

**Validation:** Recommended, not strictly required.

**Warning if Empty:** “You have not selected a backup executor. If your primary executor cannot act, this may create practical difficulties.”

  

**6.5. Professional Executor Field**

**Field Label:** Professional Executor

**Field Type:** Optional person / organisation selector

**Options:**

  - Lawyer
  - Notary
  - Accountant
  - Trust company
  - Other professional

  

1.  **\*\*Guardianship, if applicable (inc. Pets)\*\***

**7.1. Screen Title**

***Text:*** Guardianship Wishes

**7.2. Display Rule**

This screen appears only if:

  - My Family includes minor children
  - User has dependants
  - User has recorded care responsibilities

**7.3. Guidance Text**

***Text:*** *“If you have minor children or dependants, you may want to record guardianship wishes. Depending on your jurisdiction, these wishes may guide a court or authority but may not be automatically binding.”*

**7.4. Primary Guardian Field**

**Field Label:** Primary Guardian

**Field Type:** Person selector

**Options:**

  - Existing family member
  - Existing network contact
  - Add new person

  

**7.5. Backup Guardian Field**

**Field Label:** Backup Guardian

**Field Type:** Person selector

  

**7.6. Children / Dependants Covered**

**Field Label:** Children or Dependants Covered

**Field Type:** Multi-select checklist

**Options:** Pulled from My Family and dependants records.

  

**7.7. Care Preferences**

**Field Label:** Care Preferences

**Field Type:** Long text area

**Placeholder:** “Add any care preferences, routines, values, schooling wishes, or other guidance.”

  

**7.8. Financial Support Instructions**

**Field Label:** Financial Support Instructions

**Field Type:** Long text area

**Placeholder:** “Add any wishes about how funds should be used to support children or dependants.”

  

**7.9. People Not Preferred as Guardians**

**Field Label:** People Not Preferred as Guardians

**Field Type:** Optional person selector / free text

**Default State:** Optional

  

**7.10. Smart Warning**

**Text:** *“You have a minor child listed in My Family but no guardian selected. You can continue, but you may want to add guardianship wishes.”*

  

1.  **\*\*Beneficiaries\*\***

**8.1. Screen Title**

**Text:** Choose Beneficiaries

**8.2. Guidance Text**

**Text:** “Beneficiaries are the people or organisations you want to receive property, money, or other benefits under your Will.”

**Reserved Share Guidance:** “Some close family members may have legal rights even if they are not named as beneficiaries. PlanAfter can highlight potential issues, but legal review is recommended before excluding close family members.”

**8.3. Beneficiary Selector**

**Field Label:** Beneficiary

**Field Type:** Person / organisation selector

**Options:**

  - Spouse
  - Children
  - Family members
  - Network contacts
  - Charity
  - Organisation
  - Trust
  - Add new beneficiary

**8.4. Beneficiary Type**

**Field Label:** Beneficiary Type

**Field Type:** Dropdown

**Options:**

  - Person
  - Charity
  - Organisation
  - Trust

  

**8.5. Relationship Field**

**Field Label:** Relationship

**Field Type:** Dropdown / text field

**Options:**

  - Spouse
  - Child
  - Parent
  - Sibling
  - Friend
  - Charity
  - Organisation
  - Other

  

**8.6. Contact Details**

**Field Label:** Contact Details

**Field Type:** Expandable contact card

**Fields:**

  - Email
  - Phone
  - Address
  - Registration number, for charities / organisations
  - Notes

  

**8.7. Backup Beneficiary**

**Field Label:** Backup Beneficiary

**Field Type:** Person / organisation selector

**Helper Text:** “Choose who should receive this gift if the original beneficiary cannot receive it.”

  

**8.8. Add Beneficiary Button**

**Button Label:** Add Beneficiary

**Action:** Adds selected beneficiary to Will beneficiary list.

**8.9. Smart Warning**

**Text:** “This beneficiary is not currently in My Family or My Network. Add enough identifying details so your executor can identify them later.”

  

1.  **\*\*Gifts & Asset Distribution\*\***

After all the information has been provided/confirmed by the PlanOwner, the PlanOwner can begin recording the posthumous allocation of the assets, as far as it has been permitted by the applicable jurisdiction.

**9.1. Screen Title**

**Text:** Gifts & Asset Distribution

**9.2. Guidance Text**

**Text:** “You can leave specific gifts to named beneficiaries, or you can leave everything through your residual estate to be divided in accordance with default rules. Specific gifts may become outdated if you sell or replace the asset later.”

**Liability Guidance Text:**

“Some assets may have debts, charges, or obligations attached. Your executor or your beneficiary may need to settle those before the asset can be transferred and/or received by the beneficiary as intended.”

**9.3. Gift Type Field**

**Field Label:** Gift Type

**Field Type:** Dropdown

**Options:**

  - Specific gift
  - Cash gift
  - Percentage gift
  - Asset-linked gift
  - Charitable gift
  - Conditional gift

  

**9.4. Asset Selection Field**

**Field Label:** Select Asset

**Field Type:** Asset selector

**Options:** Pulled from confirmed assets.

**Display:**

  - Asset name
  - Asset type
  - Estimated value
  - Linked liability
  - Jurisdiction
  - Ownership status

  

**9.5. Beneficiary Field**

**Field Label:** Who should receive this gift?

**Field Type:** Beneficiary selector

**Validation:** Required for each gift.

  

**9.6. Amount / Percentage Field**

**Field Label:** Amount or Share

**Field Type:** Currency input / percentage input

**Validation:** Required for cash or percentage gifts.

  

**9.7. Backup Recipient Field**

**Field Label:** Backup Recipient

**Field Type:** Beneficiary selector

**Validation:** Recommended.

  

**9.8. Notes & Instructions Field**

**Field Label:** Notes & Instructions

**Field Type:** Long text area

**Placeholder:** “Add any details, wishes, or conditions relating to this gift.”

  

**9.9. Add Gift Button**

**Button Label:** Add Gift

**Action:** Adds the gift to the Will distribution list.

  

**9.10. Smart Checks**

**Examples:**

“You selected an asset that is jointly owned. Depending on how it is owned, it may not pass under your Will.”

“You selected a property with a mortgage. Consider whether the beneficiary receives the property subject to the mortgage or whether other estate funds should be used to repay it.”

“You selected an asset located outside the Will jurisdiction. Legal advice is recommended.”

.

  

1.  **\*\*Residual Estate\*\***

**10.1. Screen Title**

**Text:** Residual Estate

**10.2. Guidance Text**

**Text:** “Your residual estate is everything left after debts, taxes, expenses, and specific gifts have been dealt with. Naming residual beneficiaries helps avoid gaps in your Will.”

**Reserved Share Guidance Text:**

“If your selected jurisdiction protects reserved heirs, your residual distribution should be reviewed against those rules, especially if close family members receive little or nothing.”

**10.3. Residual Beneficiary Field**

**Field Label:** Who receives the residue?

**Field Type:** Beneficiary selector

**Validation:** At least one residual beneficiary is required.

  

**10.4. Distribution Type Field**

**Field Label:** How should the residue be divided?

**Field Type:** Radio buttons

**Options:**

  - Equal shares
  - Custom percentages

  

**10.5. Percentage Share Field**

**Field Label:** Percentage Share

**Field Type:** Percentage input

**Display Rule:** Appears only if Custom percentages is selected.

**Validation:** All percentages must total 100%.

**Error Message:** “Residual estate percentages must total 100%.”

  

**10.6. Backup Beneficiary Field**

**Field Label:** Backup Beneficiary

**Field Type:** Beneficiary selector

  

**10.7. Predeceased Beneficiary Field**

**Field Label:** What happens if a beneficiary dies before you?

**Field Type:** Radio buttons

**Options:**

  - Their share goes to their children
  - Their share goes to the remaining beneficiaries
  - Their share goes to a named backup beneficiary
  - Not sure

  

**10.8. Validation**

The system validates:

  - At least one residual beneficiary has been selected
  - Percentages total 100%
  - Backup scenario is selected or acknowledged

  

1.  **\*\*Special Instructions\*\***

**11.1. Screen Title**

**Text:** Special Instructions

**11.2. Guidance Text**

**Text:** “You may add personal notes or special instructions to your Will. These may include personal statements, wishes about timing of distribution, or explanations for certain decisions. Some instructions may not be legally enforceable depending on your jurisdiction.”

**11.3. Special Instructions Field**

**Field Label:** Special Instructions

**Field Type:** Long text area

**Placeholder:** “Write any additional wishes, notes, explanations, or instructions here.”

**Character Limit:** Recommended soft limit: 5,000 characters

**Validation:** Optional.

  

**11.4. Sensitive Instruction Warning**

**Trigger Examples:**

  - Conditions attached to gifts
  - Excluding close family members
  - Instructions involving minors
  - Instructions involving unlawful or unclear conditions

**Warning Text:**

“Some special instructions may require legal review before they can be relied on.”

1.  **\*\*Review & Confirm\*\***

  

**12.1. Screen Title**

**Text:** Review & Confirm

**12.2. Review Sections**

**Display Sections:**

  - Personal details
  - Jurisdiction
  - Family and dependants
  - Assets and liabilities
  - Executors
  - Guardianship, if applicable
  - Beneficiaries
  - Gifts and asset distribution
  - Residual estate
  - Special instructions
  - Warnings shown
  - Legal review recommendation

**12.3. Edit Buttons**

**Button Label:** Edit

**Button State:** Enabled

**Action:** Returns user to the relevant step.

  

**12.4. Required Acknowledgement Checkboxes**

**Field Type:** Checkbox list

**Required Options:**

☐ I confirm this Will draft is being created for me, the PlanOwner.

☐ I confirm I have reviewed my family members, assets, and liabilities.

☐ I understand some family members may have legal rights regardless of my wishes.

☐ I understand this creates a draft Will and that signing, witnessing, notarisation, registration, or legal review may be required.

☐ I confirm that PlanAfter has not given me any legal advice of any kind and has only provided me with some non-legal guidance.

**12.5. Generate Draft Button**

**Button Label:** Generate Will Draft

**Button State:** Disabled until all required acknowledgements are checked.

**Action:** Generates the Will draft package.

**Disabled Tooltip:** “Please complete all required acknowledgements before generating your draft.”

  

1.  **\*\*Generate Draft\*\***

**13.1. Screen Title**

**Text:** Generate Will Draft

**13.2. Loading State**

**Text:** “Generating your Will draft…”

**Subtext:** “This may take a few moments. Please do not close this window.”

  

**13.3. Success State**

**Text:** “Your Will draft has been generated.”

**13.4. Generated Files**

**File Outputs:**

  - Generated Will PDF
  - Generated Will DOCX
  - Plain-language summary

**13.5. Stored Audit Data**

The system stores:

  - Questionnaire answers
  - Data sources used
  - Warnings shown
  - Warnings acknowledged
  - Legal review recommendation status
  - Generation timestamp
  - Version number

**13.6. Primary Button**

**Button Label:** View Draft

**Action:** Opens generated Will draft preview.

**13.7. Secondary Button**

**Button Label:** Go to Next Steps

**Action:** Opens Legalisation Guidance.

  

**13.8. Download Buttons**

**Button Labels:**

  - Download PDF
  - Download DOCX
  - Download Summary

  

1.  **\*\*Next Steps / Legalisation Guidance\*\***

The final layer tells the PlanOwner that the draft has been created, but it may not yet be legally valid and in order to make it so, the PlanOwner must follow a list of steps in order to validate the will. The list of steps is dependent on the jurisdiction of the PlanOwner and the assets. 

**14.1. Screen Title**

**Text:** Next Steps to Legalise Your Will

**14.2. Main Guidance Text**

**Text:** “Your draft has been created, but it may not yet be legally valid. To make it legally effective, you must follow the legalisation steps required in your selected jurisdiction.”

**14.3. Legalisation Option Selector**

**Field Label:** Choose legalisation method

**Field Type:** Cards / radio selector

**Options for Bulgaria:**

  - Personally Handwritten Will
  - Notarised Will

  

**14.4. Personally Handwritten Will Card**

**Card Title:** Personally Handwritten Will

**Steps Displayed:**

1.  Review the generated draft
2.  Write the Will entirely by hand yourself
3.  Add the date by hand and sign personally
4.  Decide where the original Will is kept
5.  Make sure trusted people know how the original can be found

**Important Warning Text:** “Do not type it. Do not print the PlanAfter draft and sign it. Do not ask someone else to write it for you.”

  

**14.5. Notarised Will Card**

**Card Title:** Notarised Will

**Steps Displayed:**

1.  Review the PlanAfter draft
2.  Arrange a meeting with a notary
3.  Attend personally
4.  Arrange two witnesses
5.  Declare your Will to the notary
6.  Confirm the notary-read version
7.  Sign with the witnesses and notary
8.  Ensure the notary registers and stores the Will
9.  Upload a copy or note to PlanAfter

  
  

**IMPORTANT:** Following the death of the PlanOwner, the will must be officially announced by a notary for it to have any legal standing  - this means that executors/trusted people must go to the notary immediately following the death of the PlanOwner. The notary then rewrites the will word for word and both the notary and the person who brought the will sign this rewritten copy. Beneficiaries are then given an officially certified copy of this will which they can use to attest their rights to institutions like banks, insurance companies and other governmental authorities. 

  

**15. GLOBAL FLOW BUTTONS**

  

**15.1. Save & Finish Later**

**Button Label:** Save & Finish Later

**Button State:** Enabled on all creation process screens after the introduction.

**Action:** Saves current progress and exits to Will landing page.

**System Behavior:**

  - Will landing page button changes from Create Will to Continue Will Creation
  - Saved progress is restored when user returns
  - No draft is generated until the process is completed

  

**15.2. Back Button**

**Button Label:** Back

**Action:** Returns to previous step.

  

**15.3. Continue Button**

**Button Label:** Continue

**Action:** Saves current step and opens next step.

**State:** Disabled until required fields on the current screen are complete.

  

**15.4. Cancel Button**

**Button Label:** Cancel

**Action:** Shows confirmation modal.

**Confirmation Text:** “Are you sure you want to leave? Your saved progress will remain available.”

  

**15.5. Progress Indicator**

**Field Type:** Step progress bar

**Display:** Step X of 14

**Example:** Step 4 of 14 — Family & Dependants

**16. GLOBAL STATES**

  

**16.1. Not Started**

**State Meaning:** The user has not begun the Will Creation Process.

**Landing Page Button:** Create Will

  

**16.2. In Progress**

**State Meaning:** The user has started the process and saved progress.

**Landing Page Button:** Continue Will Creation

  

**16.3. Draft Generated**

**State Meaning:** The user completed the process and generated a Will draft.

**Landing Page Button:** Create Will disabled

**Management Button:** Manage Will

  

**16.4. Legal Review Recommended**

**State Meaning:** System has detected risk flags.

**Examples:**

  - Cross-border assets
  - Reserved heirs excluded
  - Real estate abroad
  - Complex family structure
  - Special conditions attached to gifts

  

**16.5. Signed / Legalised**

**State Meaning:** User has uploaded or recorded legal completion details.

**16.6. Superseded / Revoked**

**State Meaning:** A newer Will has replaced this Will or the user has marked it as no longer current.

  

**MANAGE WILL PROCESS**

Once a Will exists in PlanAfter, the Platform should treat it as a living managed document, not a one-off generated file. The user should be able to return to it, review it, update it, replace it, upload a new signed version, or respond to changes elsewhere in their plan

**Structure**

1.  Will Header

The header is the same as the one that appears once the user clicks on the Will section from the left sidebar menu. It includes the following fields:

1.  Document status:
2.  Jurisdiction / country / state
3.  Language
4.  Last updated
5.  Number of items in Will?
6.  Total Inheritance Value
7.  Number of Beneficiaries
8.  Current will source: Created in PlanAfter / Uploaded by user / Not added yet
9.  Legal completion status: Not completed / Requires signing / Signed copy uploaded / Marked final

Legal disclaimer -  “PlanAfter merely provides a guided process and is not intended to substitute legal advice”

1.  Expandable Cards (similar to those in person records and Assets & Liabilities)

Each card represents the key sections of the Will and can be used to edit the information. The following is a list of the expandable cards: 

  - Introduction & Suitability
  - Jurisdiction
  - Personal Details
  - Family & Dependants
  - Estate Snapshot: Assets & Liabilities
  - Executors
  - Guardianship, if applicable
  - Beneficiaries
  - Gifts & Asset Distribution
  - Residual Estate
  - Special Instructions
  - Version History & Uploads
  - Legalisation Instructions

  

1.  Re-Generate Flow

  

The user is prompted to regenerate Will when either key Will details have been changed from any of the related sections of the platform (for example, if the user adds a new child in the Family & Relationships section) or when the user navigates to the Manage Will section and changes any of the details in the expandable cards. The pop-up has two buttons - ‘Regenerate Will’ and ‘Remind Me Later’. 

  

The regeneration flow has the following structure:

  

User changes key Will details →  User is prompted via pop-up message to regenerate Will from Manage Will section → User clicks Regenerate Will which regenerates Will → If the User clicks on Remind Me Later, the user gets periodic reminders to do so → Alternatively, the User navigates to the Manage Will section and clicks on ‘Regenerate Will’ button → New Will is generated with new changes that have affected it → In version history, both the first Will and the new Will can be seen.

  

1.  Regenerate Will Button

  

Following the row of expandable cards, a  ‘Regenerate Will’ button appears that creates a new Will containing the latest details updated by the PlanOwner. The PlanOwner is then informed that the new Will can be found in the Version History & Uploads card, as well as the Vault.

  

1.  Upload Will Button

  

Next to the ‘Regenerate Will’ button is an ‘Upload Will’ button that allows the user to upload a new Will at any time. Uploaded Wills are stored in the Version History & Uploads card, as well as in the Vault. 

  
  
  
  
  

**PURPOSE**

**Specific:** Managed Will Document Area

Once a Will exists in PlanAfter, the platform should treat it as a living managed document, not as a one-off generated file.

The Manage Will section exists to:

  - Allow the PlanOwner to return to the Will at any time
  - Review the current Will details
  - Update Will-related information through expandable cards
  - Replace an existing Will
  - Upload a new signed or legalised version
  - Respond to changes made elsewhere in the PlanAfter plan
  - Regenerate the Will when important linked information has changed
  - Store all Will versions, uploads, and generated files in one managed area
  - Preserve version history for auditability and future review

The Manage Will section becomes the main ongoing area for all Will-related actions after:

  - A Will has been created through the PlanAfter guided Will creation process
  - A Will has been uploaded by the user
  - A signed or legalised copy has been uploaded
  - The user needs to regenerate the Will after key plan changes

This area is the long-term management layer for the PlanOwner’s Will.

**1. MANAGE WILL PAGE STRUCTURE**

The Manage Will page contains:

1.  Will Header
2.  Expandable Will Detail Cards
3.  Regenerate Will Button
4.  Upload Will Button
5.  Version History & Uploads
6.  Legalisation Instructions

The page should allow the PlanOwner to review, update, regenerate, upload, and manage Will versions from one central location.

**2. WILL HEADER**

The Will Header is the same header that appears when the user opens the Will section from the left sidebar menu.

**2.1. Header Purpose**

The header exists to give the PlanOwner a clear, high-level snapshot of the current Will status, document source, legal completion status, and key Will summary data.

**2.2. Header Fields**

The Will Header includes the following fields:

The Will Header exists to:

  

● Present the Will as a core legal planning document inside PlanAfter

● Display the current document status and legal completion state

● Anchor jurisdiction, language, beneficiaries, assets, and estate value logic

● Show whether the Will was created inside PlanAfter or uploaded by the user

● Provide a clear readiness snapshot before legal review, signing, or final upload

● Displays:

  

○ Document Status

○ Jurisdiction / Country / State

○ Language

○ Last Updated

○ Number of items included in the Will

○ Total Value

○ Number of Beneficiaries

○ Current Will Source

○ Legal Completion Status

○ Legal Disclaimer

  

From there, continue directly into a Disclaimer that PlanAfter is not a substitute for legal advice.

  

Fields: 

  

**2.3. Back Button Navigation**

  

**Behavior:** When clicked, it triggers a navigation action to return the user to the previous directory, such as Legal Documents, Dashboard, or Estate Plan Overview.

**Icon:** Left-pointing arrow (\<)

**Text:** “Back”

**Style:** Dark gray text, turning to PlanAfter Primary Green on hover

  

**Use Case:**

  - User navigates from Legal Documents to “Will.”
  - User clicks “Back” to return to Legal Documents.
  - User navigates from Estate Plan Overview to “Will.”
  - User clicks “Back” to return to Estate Plan Overview.

  

**2.4. Will Document Icon / Avatar**

  

**States:**

  - Empty document icon when no Will exists yet
  - Draft document icon when a Will is in progress
  - Uploaded document icon when an existing Will has been added
  - Signed / final document icon when legal completion is marked final

  

**Status Dot:**

  - Grey — Not started
  - Yellow — In progress
  - Blue — Draft generated
  - Purple — Ready for legal review
  - Green — Signed / legalised
  - Dark grey — Uploaded existing document
  - Red — Superseded / revoked

  

**2.5. Will Title**

  

**Functionality:** Displays the name prominently in the Will Header Card.

**Default Text:** Will

**Optional Display Logic:**

  - If jurisdiction is selected, display: “Will — \[Jurisdiction\]”
  - If a signed copy exists, display: “Will — Final Copy”

  

**2.6. Breadcrumb Navigation**

  

**Functionality:** Displays the current location within the platform hierarchy.

**Format:** Legal Documents / Will

**Styling:** All text is Gray, separated by a slash 

  

**2.7. Document Status**

  

**Text:** ‘Document Status:’

**Status Options:**

  - Not started
  - In progress
  - Draft generated
  - Ready for legal review
  - Signed / legalised
  - Uploaded existing document
  - Superseded / revoked

  

**Display Logic:** Status is updated automatically based on user actions, uploaded files, or completion steps

**Hover:** “Your Will status shows where this document is in the preparation and legal completion process.”

**System Behavior:**

  - If the user begins the Will guided flow, status changes from “Not started” to “In progress.”
  - If the system generates a draft, status changes to “Draft generated.”
  - If all required sections are complete, status may change to “Ready for legal review.”
  - If a signed copy is uploaded, status changes to “Signed / legalised.”
  - If a newer Will replaces this one, status changes to “Superseded / revoked.”

  

**2.8. Jurisdiction / Country / State**

  

**Text:** ‘Jurisdiction:’

**States:**

  - Not selected
  - Selected jurisdiction

**Display Examples:**

  - Jurisdiction: Not selected
  - Jurisdiction: United Kingdom
  - Jurisdiction: United States / California
  - Jurisdiction: Bulgaria

**Functionality:**

  - Displays the legal jurisdiction used for Will preparation logic
  - May affect document wording, inheritance rules, signing requirements, and legal review prompts

**System Behavior:**

  - If no jurisdiction is selected, show warning state: “Jurisdiction required before legal completion.”
  - If jurisdiction is selected, display the selected country / state clearly in the header.

  

**2.9. Language**

  

**Text:** ‘Language:’

**Display Examples:**

  - Language: English
  - Language: Bulgarian
  - Language: German

**Functionality:**

  - Displays the language currently selected for the Will document
  - Used for document generation, review, and user-facing instructions

  

**2.10. Last Updated**

  

**Text:**’Last Updated:’

**Date Format:** DD, MM, YYYY

**Examples:**

  - Last Updated: Jan 05, 2026
  - Last Updated: Feb 14, 2026

**Functionality:**

  - Displays the most recent update to the Will record
  - Updates when the user changes Will data, uploads a document, generates a draft, or changes legal completion status

  

**2.11. Number of Items in Will**

  

**Text:** ‘Items in Will:’

**Display Examples:**

  - Items in Will: 0
  - Items in Will: 12

**Functionality:**

  - Shows the total number of assets, gifts, or estate items currently included in the Will
  - Read-only projection from the Will contents

  

**2.12. Total Value**

  

**Text:** ‘Total Value:’

**Display Examples:**

  - Total Value: Not calculated
  - Total Value: £250,000
  - Total Value: €475,000
  - Total Value: $1,200,000

**Functionality:**

  - Displays the estimated total value of assets included in the Will
  - Calculated from linked estate items where values are available

**Edge Cases:**

  - If no assets have been added: “Total Value: Not calculated”
  - If some assets are missing values: Show soft warning “Some items do not have values yet.”

  

**2.13. Number of Beneficiaries**

  

**Text:**’Beneficiaries:’

**Display Examples:**

  - Beneficiaries: 0
  - Beneficiaries: 3

**Functionality:**

  - Displays the number of beneficiaries currently named in the Will
  - Pulled from beneficiary assignments inside the Will preparation flow

**System Behavior:** If no beneficiaries are added, show warning state “No beneficiaries added yet.”

  

**2.14. Current Will Source**

  

**Text: ‘**Current Will Source:’

**Source Options:**

  - Created in PlanAfter
  - Uploaded by user
  - Not added yet

**Display Logic:**

  - If the user completes the guided Will flow, display “Created in PlanAfter”
  - If the user uploads an existing Will, display “Uploaded by user”
  - If no Will exists yet, display “Not added yet”

  

**2.15. Legal Completion Status**

  

**Text:** ‘Legal Completion Status:’

**Status Options:**

  - Not completed
  - Requires Legalisation
  - Signed copy uploaded
  - Marked final

**Functionality:**

  - Shows whether the Will is only prepared, ready for signing, signed, or finalized inside PlanAfter
  - Separate from document drafting status

**System Behavior:**

  - Draft generated but unsigned:“Requires Legalisation”
  - Signed file uploaded “Signed copy uploaded”
  - User confirms final version: “Marked final”
  - No completed document exists: “Not completed”

  

**2.16. Legal Disclaimer**

  

**Text:** “IMPORTANT: PlanAfter merely provides a guided process and is not intended to substitute legal advice.”

**Functionality:**

  - Always displayed in the Will Header or directly beneath the header card
  - Must remain visible before legal completion actions
  - Reinforces that PlanAfter provides guidance and document preparation support, not legal advice

  

**2.17. Side Menu of the Will Header Card**

  

**Action Sidebar:** Slim w-\[72px\], Black background, Rounded right edge.

**Icons:**

  - Create / Edit / Continue Will
  - Upload Document
  - Download
  - Share

  

**2.18. Primary Action Buttons**

**2.18.1. Continue / Create Will**

**Button Text Variants:**

  - Create Will
  - Continue Will
  - Review Draft

**Action:** Opens the guided Will preparation flow.

**2.18.2. Upload Existing Will**

**Action:** Allows the user to upload an existing Will document.

System Behavior:

  - Updates Current Will Source to “Uploaded by user”
  - Updates Document Status to “Uploaded existing document”
  - Prompts user to confirm whether this uploaded version should be marked as final

**2.18.3. Download**

**Action:** Generates and downloads a PDF version of the Will record or available draft.

**2.18.4. Share**

**Action:** Opens the standard document-sharing modal for permissions and access management.

**3. EXPANDABLE CARD STRUCTURE**

Each expandable card in the **Manage Will** section follows the same pattern used across PlanAfter records.

Each card should include:

  - Location
  - Title
  - Subtitle
  - Narrative
  - Purpose & UX principles
  - States of the card
  - Edit mode behavior
  - Field-by-field specification
  - Save logic
  - System-level logic
  - Notifications / UX copy

The cards are privacy-conscious by default. In collapsed state, they show only the title, subtitle, and caret icon. Sensitive Will details are only shown once the card is expanded.

**Card II. JURISDICTION**

**Location:** My Plan → Will → Manage Will → Card 2

**Title:** Jurisdiction

**Subtitle:** Review the legal jurisdiction used for your Will.

**Narrative:**

This card stores the jurisdiction used for the Will and identifies cross-border risks that may affect inheritance rules, signing requirements, legalisation steps, reserved inheritance rights, and whether professional legal review is recommended.

**1. PURPOSE & UX PRINCIPLES**

The Jurisdiction card is the legal location anchor for the Will.

It consolidates:

  - Selected jurisdiction
  - Country / state / region
  - Cross-border asset indicators
  - Real estate abroad
  - Family or dependants abroad
  - Will coverage scope

This card directly powers:

  - Legal template logic
  - Reserved share guidance
  - Signing and legalisation instructions
  - Cross-border warnings
  - Regeneration triggers
  - Legal review recommendation status

**UX Roles of the Card**

**Legal Context Provider****  
** Determines which legal guidance and Will template logic apply.

**Risk Detector****  
** Flags multi-country assets, real estate abroad, or family members in different jurisdictions.

**Regeneration Trigger****  
** Changing jurisdiction should always trigger Will regeneration.

**2. STATES OF THE CARD**

**2.1. Collapsed State**

**Title:** Jurisdiction  
**Subtitle:** Review the legal jurisdiction used for your Will.  
**Caret icon:** ˅

**Behaviour:**

No jurisdiction details are shown in collapsed state unless global design allows a small status badge.

Clicking anywhere expands into View Mode.

**2.2. Expanded View — Read Mode**

**A. Header Area**

**Narrative text:**

“This card stores the jurisdiction used for the Will and identifies cross-border risks that may affect inheritance rules, signing requirements, and legalisation steps.”

**B. Edit Icon**

Top-right pencil icon → opens Edit Mode.

**C. Sections Displayed in Read Mode**

  - Selected Jurisdiction
  - Country / State / Region
  - Assets in another country
  - Real estate abroad
  - Family members or dependants abroad
  - Will coverage scope
  - Risk flags
  - Legal review recommendation

**3. EDIT MODE**

Triggered by pencil icon. All fields become editable. Unsaved changes attempt → “Unsaved Changes” modal.

**Title:**  “Unsaved Changes”

**Text:**  “You are in Edit Mode\! Do you want to save changes before exit?”

**Buttons:**

  - “Cancel”
  - “Save”

**4. FIELD-BY-FIELD SPECIFICATION**

**4.1. Selected Jurisdiction**

**Label:** Selected Jurisdiction  
**Field Type:** Dropdown / searchable select

**Options:**

  - Country
  - Country + State / Region, where applicable

**Placeholder:****  
** Select jurisdiction

**Validation:****  
** Required

**Inline Error:****  
** “Please select the jurisdiction for this Will.”

**Helper Text:****  
** “Jurisdiction affects inheritance rules, signing requirements, and legalisation steps.”

**4.2. Assets in Another Country**

**Label:** Do you own assets in another country?  
**Field Type:** Radio buttons

**Options:**

  - Yes
  - No
  - Not sure

**Rules:** If Yes or Not sure → show cross-border warning.

  

**4.3. Real Estate Abroad**

**Label:** Do you own real estate in another country?  
**Field Type:** Radio buttons

**Options:**

  - Yes
  - No
  - Not sure

**Warning:** “Real estate located outside your selected jurisdiction may require separate legal advice or a separate Will.”

  

**4.4. Family Members / Dependants Abroad**

**Label:** Do you have family members, beneficiaries, or dependants in another country?  
**Field Type:** Radio buttons

**Options:**

  - Yes
  - No
  - Not sure

  

**4.5. Will Coverage**

**Label:** Do you want this Will to cover all assets or only assets in this jurisdiction?  
**Field Type:** Radio buttons

**Options:**

  - All assets
  - Only assets in this jurisdiction
  - Not sure

  

**5. SAVE LOGIC**

Save validates:

  - Jurisdiction selected
  - Required radio fields answered
  - Cross-border warning acknowledged, if applicable

On success:

  - Save jurisdiction values
  - Update legal guidance
  - Update legalisation instructions
  - Mark Will as requiring regeneration

**6. SYSTEM-LEVEL LOGIC**

**6.1. Jurisdiction = Legal Logic Anchor**

Changing jurisdiction recalculates:

  - Legal template logic
  - Reserved share guidance
  - Legalisation instructions
  - Signing requirements
  - Risk flags

**6.2. Regeneration Trigger**

Any jurisdiction change triggers:

  - Regeneration prompt
  - “Regeneration recommended” state
  - Legal review recommendation, if risk flags exist

**7. NOTIFICATIONS / UX COPY**

**Jurisdiction Changed:****  
** “Your Will jurisdiction has changed. You should regenerate your Will so the document reflects the latest legal context.”

**Cross-Border Warning:****  
** “You have indicated assets or family connections in another country. Legal review is recommended.”

**Card III. PERSONAL DETAILS**  
  

**Location:** My Plan → Will → Manage Will → Card 3

**Title:** Personal Details

**Subtitle:** Review the personal information used to identify you in your Will.

**Narrative:** This card displays the PlanOwner’s personal details used in the Will. These details help clearly identify the person making the Will and reduce the risk of confusion during legal review, administration, or post-loss processes.

  

**1. PURPOSE & UX PRINCIPLES**

The Personal Details card is the identity anchor for the Will.

It consolidates:

  - Full legal name
  - Date of birth
  - Current address
  - Marital status
  - Children and dependants summary
  - Identity verification status

This card directly powers:

  - Will identity clause
  - Legal template logic
  - Jurisdiction assumptions
  - Family and dependant checks
  - Reserved heir analysis
  - Regeneration triggers

**UX Roles of the Card**

**Identity Anchor****  
** Confirms the Will belongs to the PlanOwner.

**Legal Accuracy Layer****  
** Ensures the Will uses accurate name, date of birth, and address details.

**Family Logic Bridge****  
** Links marital status, children, and dependants to inheritance logic.

**2. STATES OF THE CARD**

**2.1. Collapsed State**

**Title:** Personal Details  
**Subtitle:** Review the personal information used to identify you in your Will.  
**Caret icon:** ˅

**Behaviour:** No personal details shown in collapsed state for privacy. Clicking anywhere expands into View Mode.

  

**2.2. Expanded View — Read Mode**

**A. Header Area**

Narrative text shown once.

**B. Edit Icon**

Top-right pencil icon → opens Edit Mode or redirects to My Profile for locked identity fields.

**C. Sections Displayed in Read Mode**

  - Identity Verification Status
  - Full Legal Name
  - Date of Birth
  - Current Address
  - Marital Status
  - Children / Dependants Summary

**3. EDIT MODE**

Triggered by pencil icon.

  

**Editable fields:**

  - Current address
  - Marital status, if not locked by other rules
  - Children / dependants summary via linked family records

**Locked fields:**

  - Full legal name, if identity verified
  - Date of birth, if identity verified

Locked identity fields redirect to My Profile or verification rules.

**4. FIELD-BY-FIELD SPECIFICATION**

**4.1. Identity Verification Status**

**Label:** Identity Verification  
**Field Type:** Status badge

**Options:**

  - Unverified
  - Pending
  - Verified
  - Failed

**Rules:** Verified identity is required before generating or regenerating a PlanAfter-created Will.

**4.2. Full Legal Name**

**Label:** Full Legal Name  
**Field Type:** Read-only text field if verified

**Source:** My Profile → Essential Info

**Validation:** Required

**Helper Text:** “Your Will needs to clearly identify you as the person making the Will.”

**4.3. Date of Birth**

**Label:** Date of Birth  
**Field Type:** Read-only date field if verified

**Display Format:** DD, MM, YYYY

**Validation:**  Required

**4.4. Current Address**

**Label:** Current Address  
**Field Type:** Address display / edit field

**Source:** My Profile → Contact Info

**Validation:** Required for Will generation

**Helper Text:** “Using your current address reduces the risk of confusion later.”

**4.5. Marital Status**

**Label:** Marital Status  
**Field Type:** Dropdown

**Options:**

  - Single
  - Married
  - Civil partnership
  - Divorced
  - Widowed
  - Separated
  - Partnered / cohabiting
  - Prefer not to say

**Validation:** Required

**4.6. Children / Dependants Summary**

**Label:** Children and Dependants Summary  
**Field Type:** Read-only summary with edit path

**Display:**

  - Biological children: \[number\]
  - Adopted children: \[number\]
  - Step-children: \[number\]
  - Other dependants: \[number\]

**Button:** Review Family Records

**Helper Text:** “Biological, adopted, and step-children are separated because inheritance rights may differ by jurisdiction.”

**5. SAVE LOGIC**

Save validates:

  - Required identity fields exist
  - Address is complete
  - Marital status selected
  - Family summary reviewed if new family changes exist

On success:

  - Update Will data source snapshot
  - Update legal template logic
  - Trigger regeneration if key details changed

**6. SYSTEM-LEVEL LOGIC**

**6.1. Identity Lock**

Verified identity fields cannot be freely edited in the Will section.

**6.2. Regeneration Trigger**

Changes to address, marital status, children, dependants, or identity information trigger regeneration.

**7. NOTIFICATIONS / UX COPY**

**Identity Not Verified:****  
** “You must verify your identity before generating or regenerating a Will.”

**Personal Details Changed:****  
** “Your personal details have changed. Regenerate your Will to reflect the latest information.”

**Card IV. FAMILY & DEPENDANTS**  
**Location:** My Plan → Will → Manage Will → Card 4

**Title:** Family & Dependants

**Subtitle:** Review family members, dependants, and potential protected heirs.

**Narrative:** This card reviews the PlanOwner’s family and dependant relationships for Will purposes. It identifies people who may be relevant to inheritance rules, reserved share protections, guardianship wishes, or legal review recommendations.

**1. PURPOSE & UX PRINCIPLES**

The Family & Dependants card is the family logic layer for the Will.

It consolidates:

  - Spouse / partner
  - Children
  - Adopted children
  - Step-children
  - Parents
  - Dependants
  - Former spouses, if relevant
  - Potential reserved heirs

This card directly powers:

  - Reserved heir checks
  - Guardianship triggers
  - Beneficiary warnings
  - Exclusion warnings
  - Legal review recommendations
  - Regeneration prompts

**UX Roles of the Card**

**Family Review Layer****  
** Gives the PlanOwner a structured summary of legally relevant family members.

**Reserved Rights Detector****  
** Highlights people who may have protected inheritance rights.

**Guardianship Trigger****  
** Detects minor children or dependants.

**2. STATES OF THE CARD**

**2.1. Collapsed State**

**Title:** Family & Dependants  
**Subtitle:** Review family members, dependants, and potential protected heirs.  
**Caret icon:** ˅ No family names are shown in collapsed state for privacy.

**2.2. Expanded View — Read Mode**

Sections displayed:

  - Family Review Table
  - Potential Reserved Heirs
  - Dependants
  - Minor Children
  - Legal Review Warnings

**3. EDIT MODE**

Editable through:

  - Add Family Member
  - Edit Family Records
  - Review Family Records

Changes may open the My Family section or quick add modal.

**4. FIELD-BY-FIELD SPECIFICATION**

**4.1. Family Review Table**

**Field Type:** Table

**Columns:**

  - Name
  - Relationship
  - Age / Adult or Minor
  - Legal Relevance
  - Included in Review
  - Action

**4.2. Relationship**

**Field Type:** System value / dropdown if manually added

**Options:**

  - Spouse
  - Civil partner
  - Partner
  - Child
  - Adopted child
  - Step-child
  - Parent
  - Former spouse
  - Dependant
  - Other family member

**4.3. Legal Relevance**

**Field Type:** System-generated badge

**Options:**

  - Potential reserved heir
  - May be relevant depending on surviving heirs
  - Dependant
  - Not currently flagged
  - Requires legal review

**4.4. Included in Review**

**Field Type:** Status badge

**Options:**

  - Included
  - Not included
  - Needs review

**5. SAVE LOGIC**

Save validates:

  - Family review completed
  - Minor/dependant warnings acknowledged
  - Excluded protected person warnings acknowledged, where relevant

On success:

  - Update Will family snapshot
  - Trigger reserved heir recalculation
  - Trigger regeneration if legally relevant changes occurred

**6. SYSTEM-LEVEL LOGIC**

**6.1. Reserved Heir Logic**

For jurisdictions with protected family shares, the system flags close family members who may have legal rights.

**6.2. Regeneration Trigger**

Adding, removing, or editing a spouse, child, dependant, or parent triggers regeneration.

**7. NOTIFICATIONS / UX COPY**

**Reserved Heir Warning:****  
** “You have listed family members who may have protected inheritance rights. Legal review is recommended if your Will excludes them or leaves them very little.”

**Family Change Detected:****  
** “Your family records have changed. Regenerate your Will to reflect the latest family information.”

**Card V. ESTATE SNAPSHOT: ASSETS & LIABILITIES**

**Location:** My Plan → Will → Manage Will → Card 5

**Title:** Estate Snapshot: Assets & Liabilities

**Subtitle:** Review the assets and liabilities connected to your Will.

**Narrative:** “This card shows the assets, liabilities, and estate-relevant records used in the Will. It helps the PlanOwner understand what property may be covered by the Will, what may pass outside the Will, and what debts or obligations may affect gifts or residual distribution.”

**1. PURPOSE & UX PRINCIPLES**

The Estate Snapshot card is the financial source layer for the Will.

It consolidates:

  - Assets
  - Liabilities
  - Ownership type
  - Linked debts
  - Beneficiary-designated assets
  - Jointly owned assets
  - Cross-border assets
  - Unclassified assets

This card directly powers:

  - Gifts and distribution logic
  - Residual estate calculation
  - Total inheritance value
  - Asset-specific warnings
  - Regeneration triggers

**2. STATES OF THE CARD**

**2.1. Collapsed State**

**Title:** Estate Snapshot: Assets & Liabilities  
**Subtitle:** Review the assets and liabilities connected to your Will.  
**Caret icon:** ˅ No values are shown in collapsed state unless allowed by privacy settings.

**2.2. Expanded View — Read Mode**

Sections displayed:

  - Assets Table
  - Liabilities Table
  - Ownership Warnings
  - Beneficiary Designation Warnings
  - Cross-Border Asset Warnings

**3. EDIT MODE**

The user can:

  - Add Asset
  - Add Liability
  - Edit in Assets & Liabilities
  - Change included/excluded status
  - Review ownership questions

**4. FIELD-BY-FIELD SPECIFICATION**

**4.1. Assets Table**

**Field Type:** Table

**Columns:**

  - Asset name
  - Asset type
  - Estimated value
  - Ownership type
  - Linked liability
  - Jurisdiction
  - Included in Will
  - Action

**4.2. Asset Type**

**Options:**

  - Financial account
  - Real estate
  - Vehicle
  - Crypto
  - Business interest
  - Intellectual property
  - Personal property
  - Life insurance
  - Retirement account
  - Trust asset
  - Other asset

**4.3. Ownership Type**

**Options:**

  - Sole owner
  - Joint owner
  - Beneficiary-designated
  - Trust-held
  - Company-owned
  - Unknown

**4.4. Included in Will**

**Field Type:** Toggle / status badge

**Options:**

  - Included
  - Excluded
  - May pass outside Will
  - Needs review

**4.5. Liabilities Table**

**Field Type:** Table

**Columns:**

  - Liability name
  - Liability type
  - Amount owed
  - Linked asset
  - Creditor
  - Included in estate calculation
  - Action

**5. SAVE LOGIC**

Save validates:

  - Required asset classification fields
  - Linked liability logic
  - Ownership type
  - Jurisdiction field, where applicable

On success:

  - Update Assets & Liabilities
  - Update Total Inheritance Value
  - Update gifts and residual estate calculations
  - Trigger regeneration if relevant changes occurred

**6. SYSTEM-LEVEL LOGIC**

**6.1. Asset Change Detection**

If assets or liabilities change elsewhere in My Plan, the Will becomes potentially outdated.

**6.2. Regeneration Trigger**

Adding, removing, reclassifying, or changing the value of assets or liabilities triggers regeneration.

**7. NOTIFICATIONS / UX COPY**

**Asset Change Detected:****  
** “Your assets or liabilities have changed. Your Will may need to be regenerated.”

**Joint Ownership Warning:****  
** “This asset may pass outside your Will depending on how it is owned.”

**Card VI. EXECUTORS**  
**Location:** My Plan → Will → Manage Will → Card 6

**Title:** Executors

**Subtitle:** Review who is responsible for administering your estate.

**Narrative:** “This card stores the people or professionals appointed to administer the estate and carry out the instructions in the Will. It distinguishes legal executors from PlanAfter platform executors used for post-loss release tasks.”

**1. PURPOSE & UX PRINCIPLES**

The Executors card is the estate administration role layer.

It consolidates:

  - Primary executor
  - Backup executor
  - Professional executor
  - Executor agreement status
  - Whether executor is also a beneficiary
  - Optional PlanAfter Executor assignment

This card directly powers:

  - Executor clause in the Will
  - Post-loss workflow permissions
  - Executor communication
  - Regeneration triggers

**2. STATES OF THE CARD**

**2.1. Collapsed State**

**Title:** Executors  
**Subtitle:** Review who is responsible for administering your estate.  
**Caret icon:** ˅ Executor names are hidden in collapsed state.

**2.2. Expanded View — Read Mode**

Sections displayed:

  - Primary Executor
  - Backup Executor
  - Professional Executor
  - Agreement Status
  - Beneficiary Conflict Flag
  - PlanAfter Executor Assignment

**3. EDIT MODE**

The user can:

  - Add Executor
  - Replace Executor
  - Add Backup Executor
  - Assign PlanAfter Executor role
  - Remove Executor

**4. FIELD-BY-FIELD SPECIFICATION**

**4.1. Primary Executor**

**Field Type:** Person selector

**Source Options:**

  - My Family
  - My Network
  - Professional advisors
  - Trusted contacts
  - Existing PlanAfter Executors
  - Add new person

**Validation:** Required

**4.2. Backup Executor**

**Field Type:** Person selector

**Validation:** Recommended

**Warning if Empty:** “You have not selected a backup executor.”

**4.3. Has This Person Agreed?**

**Field Type:** Radio buttons

**Options:**

  - Yes
  - No
  - Not yet

**4.4. Is This Person Also a Beneficiary?**

**Field Type:** Auto-detected status + manual confirmation

**Options:**

  - Yes
  - No
  - Not sure

**4.5. PlanAfter Executor Assignment**

**Field Type:** Checkbox / toggle

**Text:**  “Also assign this person as a PlanAfter Executor for post-loss release tasks.”

**Helper Text:** “This is separate from appointing someone as a legal executor in your Will.”

**5. SAVE LOGIC**

Save validates:

  - Primary executor selected
  - Executor contact details sufficient
  - Backup warning acknowledged, if no backup selected
  - PlanAfter Executor role kept separate from legal appointment

**6. SYSTEM-LEVEL LOGIC**

Changing executors triggers regeneration.

Executor role assignment may also update:

  - Post-loss access workflows
  - Executor communication module
  - Permissions management

**7. NOTIFICATIONS / UX COPY**

**Missing Executor:****  
** “Please select a primary executor.”

**No Backup Executor:****  
** “You have not selected a backup executor. You can continue, but this may create practical issues if your primary executor cannot act.”

**Card VII. GUARDIANSHIP**  
**Location:** My Plan → Will → Manage Will → Card 7

**Title**: Guardianship

**Subtitle:** Review your guardianship and care wishes for children, dependants, and pets.

Narrative: “This card stores the PlanOwner’s guardianship and care wishes for minor children, dependants, and pets. It allows the PlanOwner to identify preferred guardians, backup guardians, people who should not be considered, and any practical care instructions that may assist the relevant authorities or family members.

Guardianship wishes may guide a court or authority but may not automatically determine the outcome. The legal effect depends on the selected jurisdiction.”

**1. PURPOSE & UX PRINCIPLES**

The Guardianship card is the care-planning layer of the Will.

It consolidates:

● Minor children  
● Adult dependants requiring care  
● Other recorded care responsibilities  
● Primary guardians  
● Backup guardians  
● Care preferences  
● Financial support wishes  
● People not preferred as guardians  
● Pet care wishes, if applicable

This card directly powers:

● Guardianship clauses in the Will  
● Minor-child warnings  
● Dependant-care instructions  
● Pet care instructions  
● Legal review recommendations  
● Regeneration prompts

**UX Roles of the Card**

**Care Continuity Layer****  
**Stores practical wishes for the continued care of children, dependants, and pets.

**Guardianship Gap Detector****  
**Identifies minor children or dependants for whom no guardian has been selected.

**Legal Guidance Provider****  
**Explains that guardianship wishes may be considered by a court or authority but may not be automatically binding.

**Regeneration Trigger****  
**Ensures updated guardianship wishes are reflected in the latest Will draft.

**2. STATES OF THE CARD**

**2.1. Hidden State**

The Guardianship card does not appear if:

● The PlanOwner has no minor children  
● The PlanOwner has no dependants  
● The PlanOwner has no recorded care responsibilities  
● The PlanOwner has no pets recorded in the plan

**2.2. Collapsed State**

**Title:** Guardianship  
**Subtitle:** Review your guardianship and care wishes for children, dependants, and pets.  
**Caret icon:** ˅

**Behaviour:**

No guardian names or dependant details are shown in collapsed state for privacy.

A warning badge may appear if:

● A minor child has no guardian selected  
● A dependant has no care instructions  
● A backup guardian has not been selected  
● Pet care wishes have not been recorded

Clicking anywhere expands into View Mode.

**2.3. Expanded View — Read Mode**

**A. Header Area**

Narrative text shown once:

“This card stores your guardianship and care wishes for minor children, dependants, and pets. Depending on your jurisdiction, these wishes may guide a court or authority but may not be automatically binding.”

**B. Edit Icon**

Top-right pencil icon → opens Edit Mode.

**C. Sections Displayed in Read Mode**

● Children and Dependants Covered  
● Primary Guardian  
● Backup Guardian  
● Care Preferences  
● Financial Support Instructions  
● People Not Preferred as Guardians  
● Pet Care Wishes, if applicable  
● Smart Warnings

**3. EDIT MODE**

Triggered by pencil icon.

All applicable guardianship fields become editable.

The PlanOwner can:

● Select an existing person from My Family or My Network  
● Add a new guardian record  
● Select a backup guardian  
● Choose which children or dependants are covered  
● Add care instructions  
● Add financial support wishes  
● Record people not preferred as guardians  
● Add pet care wishes

Unsaved changes attempt → “Unsaved Changes” modal.

**Title:****  
**“Unsaved Changes”

**Text:****  
**“You are in Edit Mode\! Do you want to save changes before exit?”

**Buttons:**

● “Don’t Save”  
● “Save →”

**4. FIELD-BY-FIELD SPECIFICATION**

**4.1. Children or Dependants Covered**

**Label:** Children or Dependants Covered  
**Field Type:** Multi-select checklist

**Options:**

Pulled from:

● My Family → Minor Children  
● My Family → Adopted Children  
● My Profile → Dependants  
● Other recorded care responsibilities

**Display:**

● Name  
● Relationship  
● Age  
● Adult / Minor badge  
● Care requirement, if stored

**Validation:**

At least one child or dependant must be selected if the card is triggered by a recorded child or dependant.

**4.2. Primary Guardian**

**Label:** Primary Guardian  
**Field Type:** Person selector

**Source Options:**

● My Family  
● My Network  
● Trusted contacts  
● Add new person

**Display in View Mode:**

● Full name  
● Relationship  
● Contact status  
● Agreement status

**Validation:**

Recommended but not strictly required.

**Warning if Empty:**

“You have not selected a primary guardian. You can continue, but you may want to record guardianship wishes.”

**4.3. Backup Guardian**

**Label:** Backup Guardian  
**Field Type:** Person selector

**Source Options:**

● My Family  
● My Network  
● Trusted contacts  
● Add new person

**Validation:**

Optional but recommended.

**Warning if Empty:**

“You have not selected a backup guardian. Consider naming someone who could act if your primary choice is unable or unwilling to do so.”

**4.4. Has This Person Agreed?**

**Label:** Has this person agreed to act as guardian?  
**Field Type:** Radio buttons

**Options:**

● Yes  
● No  
● Not yet

**Rules:**

● Stored separately for primary and backup guardian  
● Does not affect the legal validity of the Will clause  
● Used as practical planning information

**4.5. Care Preferences**

**Label:** Care Preferences  
**Field Type:** Long text area

**Placeholder:**

“Add any wishes relating to routines, values, education, location, family relationships, healthcare, or other care preferences.”

**Validation:**

Optional.

**Helper Text:**

“These wishes may help guide the guardian and relevant authorities but may not be legally binding.”

**4.6. Financial Support Instructions**

**Label:** Financial Support Instructions  
**Field Type:** Long text area

**Placeholder:**

“Add any wishes relating to how funds should be used to support the child or dependant.”

**Validation:**

Optional.

**Helper Text:**

“Financial support instructions may require professional legal advice, especially where trusts, age limits, or conditions are involved.”

**4.7. People Not Preferred as Guardians**

**Label:** People Not Preferred as Guardians  
**Field Type:** Optional person selector / free text

**Options:**

● Existing family member  
● Existing network contact  
● Add new person  
● Free text explanation

**Validation:**

Optional.

**Helper Text:**

“You may record people you would prefer not to be appointed. The legal effect depends on your jurisdiction.”

**4.8. Pet Care Wishes**

**Label:** Pet Care Wishes  
**Field Type:** Expandable sub-section

**Display Rule:**

Shown if the PlanOwner has pets recorded in My Plan.

**Fields:**

● Pet name  
● Pet type  
● Preferred carer  
● Backup carer  
● Care instructions  
● Financial support wishes  
● Notes

**Helper Text:**

“Pet care wishes are practical instructions. Depending on the jurisdiction, additional arrangements may be needed.”

**5. SAVE LOGIC**

Save validates:

● Any selected guardian has sufficient identifying information  
● Covered children or dependants are selected  
● Duplicate guardian assignments are checked  
● Primary and backup guardian are not accidentally the same person unless confirmed  
● Any warnings are acknowledged

On success:

● Save guardianship wishes  
● Update Will data snapshot  
● Trigger regeneration if information changed  
● Update legal review recommendation where applicable

**6. SYSTEM-LEVEL LOGIC**

**6.1. Card Display Trigger**

The card appears dynamically if relevant records exist.

**6.2. Guardian Gap Detection**

If a minor child or dependant exists but no guardian is selected:

● Show warning badge on collapsed card  
● Show smart warning in expanded mode  
● Allow continuation after warning acknowledgement

**6.3. Regeneration Trigger**

Changing guardianship or pet care instructions triggers:

● “Regeneration recommended” status  
● Regenerate Will prompt  
● Version update after regeneration

**7. NOTIFICATIONS / UX COPY**

**Missing Guardian:****  
**“You have a minor child or dependant listed in your plan but no guardian selected. You can continue, but you may want to record guardianship wishes.”

**Missing Backup Guardian:****  
**“You have not selected a backup guardian. Consider adding one in case your primary guardian cannot act.”

**Guardianship Updated:****  
**“Your guardianship wishes have changed. Regenerate your Will to reflect the latest information.”

**Card VIII. BENEFICIARIES**  
**Location:** My Plan → Will → Manage Will → Card 8

**Title:** Beneficiaries

**Subtitle:** Review the people and organisations named to receive benefits under your Will.

**Narrative:** “This card stores the people, charities, organisations, and trusts that may receive property, money, or other benefits under the Will. It allows the PlanOwner to review beneficiary details, add new beneficiaries, identify backup beneficiaries, and resolve warnings relating to incomplete information or protected family rights.”

**1. PURPOSE & UX PRINCIPLES**

The Beneficiaries card is the recipient-management layer for the Will.

It consolidates:

● Individual beneficiaries  
● Family beneficiaries  
● Network contacts  
● Charities  
● Organisations  
● Trusts  
● Backup beneficiaries  
● Contact and identification details  
● Reserved-share warnings  
● Beneficiary completeness checks

This card directly powers:

● Gift allocation  
● Residual estate distribution  
● Backup recipient logic  
● Reserved-share warnings  
● Legal review recommendations  
● Regeneration prompts

**UX Roles of the Card**

**Recipient Directory****  
**Stores all people and organisations who may receive a benefit under the Will.

**Identification Safeguard****  
**Encourages the PlanOwner to provide enough information for executors to identify each beneficiary.

**Protected-Heir Warning Layer****  
**Highlights close family members who may have inheritance rights even if they are not selected.

**Distribution Source****  
**Provides the selectable beneficiary list used in Gifts & Asset Distribution and Residual Estate.

**2. STATES OF THE CARD**

**2.1. Collapsed State**

**Title:** Beneficiaries  
**Subtitle:** Review the people and organisations named to receive benefits under your Will.  
**Caret icon:** ˅

**Behaviour:**

No beneficiary names are shown in collapsed state for privacy.

Optional badges:

● \[Number\] beneficiaries  
● Missing details  
● Legal review recommended

Clicking anywhere expands into View Mode.

**2.2. Expanded View — Read Mode**

**A. Header Area**

Narrative text shown once:

“This card stores the people and organisations that may receive property, money, or other benefits under your Will.”

**B. Edit Icon**

Top-right pencil icon → opens Edit Mode.

**C. Sections Displayed in Read Mode**

● Beneficiary List  
● Backup Beneficiaries  
● Incomplete Records  
● Potential Protected-Heir Warnings  
● Add Beneficiary Button

**3. EDIT MODE**

Triggered by pencil icon.

The PlanOwner can:

● Add a beneficiary  
● Edit beneficiary details  
● Add identifying information  
● Select backup beneficiaries  
● Remove a beneficiary  
● Link an existing person from My Family or My Network  
● Add a charity, organisation, or trust manually

Removal of a beneficiary already used in a gift or residual distribution requires confirmation and reassignment.

Unsaved changes attempt → “Unsaved Changes” modal.

**4. FIELD-BY-FIELD SPECIFICATION**

**4.1. Beneficiary List**

**Field Type:** Table / structured list

**Columns:**

● Beneficiary name  
● Type  
● Relationship  
● Contact status  
● Backup beneficiary  
● Used in gifts  
● Used in residue  
● Action

**4.2. Beneficiary Name**

**Label:** Beneficiary Name  
**Field Type:** Person / organisation selector or text input

**Options:**

● Select from My Family  
● Select from My Network  
● Add new person  
● Add charity  
● Add organisation  
● Add trust

**Validation:** Required.

**4.3. Beneficiary Type**

**Label:** Beneficiary Type  
**Field Type:** Dropdown

**Options:**

● Person  
● Charity  
● Organisation  
● Trust

**Validation:** Required.

**4.4. Relationship**

**Label:** Relationship  
**Field Type:** Dropdown / free text

**Options for Person:**

● Spouse  
● Civil partner  
● Partner  
● Child  
● Adopted child  
● Step-child  
● Parent  
● Sibling  
● Other family member  
● Friend  
● Professional contact  
● Other

**Validation:**

Recommended for people.

**4.5. Contact Details**

**Label:** Contact Details  
**Field Type:** Expandable contact block

**Fields:**

● Email  
● Phone  
● Address  
● Date of birth, if relevant and appropriate  
● Registration number, for charities or organisations  
● Notes

**Validation:** At least one identifying field beyond name is recommended for manually added beneficiaries.

**Helper Text:** “Add enough identifying details so your executor can identify this beneficiary later.”

**4.6. Backup Beneficiary**

**Label:** Backup Beneficiary  
**Field Type:** Beneficiary selector

**Options:** Pulled from the current beneficiary list or added as a new beneficiary.

**Validation:** Optional but recommended.

**Helper Text:** “Choose who should receive this benefit if the original beneficiary cannot receive it.”

**4.7. Included in Gifts**

**Label:** Used in Gifts  
**Field Type:** Read-only status badge

**Options:**

● Yes  
● No

**Behavior:** Generated automatically based on Gifts & Asset Distribution.

**4.8. Included in Residual Estate**

**Label:** Used in Residual Estate  
**Field Type:** Read-only status badge

**Options:**

● Yes  
● No

**Behavior:** Generated automatically based on Residual Estate.

**4.9. Add Beneficiary Button**

**Button Label:** Add Beneficiary

**Action:** Opens beneficiary creation modal.

**4.10. Remove Beneficiary Button**

**Button Label:** Remove Beneficiary

**Action:** Shows confirmation modal.

**Modal Text:** “This beneficiary may be linked to gifts or residual estate instructions. Remove them only after reviewing any affected allocations.”

**5. SAVE LOGIC**

Save validates:

● Beneficiary name exists  
● Beneficiary type selected  
● Duplicate beneficiaries checked  
● Manually added beneficiaries have sufficient identifying information  
● Removed beneficiaries are no longer linked to gifts or residue unless reassigned  
● Protected-heir warnings acknowledged, where applicable

On success:

● Save beneficiary data  
● Update beneficiary list used in other Will cards  
● Update beneficiary count in Will Header  
● Trigger regeneration if information changed

**6. SYSTEM-LEVEL LOGIC**

**6.1. Cross-Card Dependencies**

Beneficiaries selected here become available in:

● Gifts & Asset Distribution  
● Residual Estate  
● Executors, if executor is also a beneficiary  
● Legal review warnings

**6.2. Protected-Heir Check**

If a potential protected heir is omitted or receives little or nothing:

● Display warning  
● Flag legal review recommendation  
● Store warning acknowledgement

**6.3. Regeneration Trigger**

Adding, removing, or editing a beneficiary triggers regeneration.

**7. NOTIFICATIONS / UX COPY**

**Incomplete Beneficiary Details:****  
**“This beneficiary does not have enough identifying information. Add further details so your executor can identify them later.”

**Beneficiary Already Exists:****  
**“This beneficiary has already been added.”

**Protected-Heir Warning:****  
**“This family member may have protected inheritance rights. Legal review is recommended before excluding them.”

**Beneficiary Updated:****  
**“Your beneficiary information has changed. Regenerate your Will to reflect the latest details.”

  

**Card IX. GIFTS & ASSET DISTRIBUTION**  
**Location:** My Plan → Will → Manage Will → Card 9

**Title:** Gifts & Asset Distribution

**Subtitle:** Review how specific assets, cash gifts, and other benefits are distributed.

**Narrative:** “This card stores the specific gifts and asset allocations recorded in the Will. It allows the PlanOwner to assign assets, cash amounts, percentages, charitable gifts, and conditional gifts to selected beneficiaries. It also highlights liabilities, ownership restrictions, cross-border assets, and other issues that may affect whether the intended distribution can take effect.”

**1. PURPOSE & UX PRINCIPLES**

The Gifts & Asset Distribution card is the specific-distribution layer of the Will.

It consolidates:

● Specific gifts  
● Cash gifts  
● Percentage gifts  
● Asset-linked gifts  
● Charitable gifts  
● Conditional gifts  
● Backup recipients  
● Linked liabilities  
● Notes and instructions  
● Asset ownership warnings  
● Cross-border warnings

This card directly powers:

● Specific gift clauses  
● Asset distribution logic  
● Residual estate calculation  
● Beneficiary allocation checks  
● Legal review warnings  
● Regeneration prompts

**UX Roles of the Card**

**Distribution Builder****  
**Allows the PlanOwner to record who should receive particular assets or gifts.

**Asset Risk Detector****  
**Flags joint ownership, mortgages, liabilities, foreign assets, and beneficiary-designated assets.

**Gap Prevention Layer****  
**Clarifies whether an asset is specifically gifted or left to the residual estate.

**2. STATES OF THE CARD**

**2.1. Collapsed State**

**Title:** Gifts & Asset Distribution  
**Subtitle:** Review how specific assets, cash gifts, and other benefits are distributed.  
**Caret icon:** ˅

**Behaviour:**

No asset values, beneficiary names, or allocation details are shown in collapsed state.

Optional badges:

● \[Number\] gifts  
● Needs review  
● Legal review recommended

**2.2. Expanded View — Read Mode**

**A. Header Area**

Narrative text shown once.

**B. Edit Icon**

Top-right pencil icon → opens Edit Mode.

**C. Sections Displayed in Read Mode**

● Gifts Table  
● Asset-Linked Gifts  
● Cash Gifts  
● Percentage Gifts  
● Charitable Gifts  
● Conditional Gifts  
● Linked Liability Warnings  
● Ownership Warnings  
● Add Gift Button

**3. EDIT MODE**

Triggered by pencil icon.

The PlanOwner can:

● Add a new gift  
● Edit an existing gift  
● Remove a gift  
● Select an asset  
● Select a beneficiary  
● Add a backup recipient  
● Add notes and instructions  
● Add a conditional instruction, where applicable  
● Confirm liability treatment  
● Review warnings

Unsaved changes attempt → “Unsaved Changes” modal.

**4. FIELD-BY-FIELD SPECIFICATION**

**4.1. Gifts Table**

**Field Type:** Table

**Columns:**

● Gift type  
● Asset / amount  
● Beneficiary  
● Share / percentage  
● Backup recipient  
● Linked liability  
● Jurisdiction  
● Status  
● Action

**4.2. Gift Type**

**Label:** Gift Type  
**Field Type:** Dropdown

**Options:**

● Specific gift  
● Cash gift  
● Percentage gift  
● Asset-linked gift  
● Charitable gift  
● Conditional gift

**Validation:** Required.

**4.3. Select Asset**

**Label:** Select Asset  
**Field Type:** Asset selector

**Options:** Pulled from Estate Snapshot: Assets & Liabilities.

**Asset Display:**

● Asset name  
● Asset type  
● Estimated value  
● Ownership type  
● Linked liabilities  
● Jurisdiction  
● Included / excluded status

**Display Rule:** Shown for specific gifts and asset-linked gifts.

**4.4. Beneficiary**

**Label:** Who should receive this gift?  
**Field Type:** Beneficiary selector

**Options:** Pulled from Beneficiaries card.

**Validation:** Required.

**4.5. Gift Amount**

**Label:** Amount  
**Field Type:** Currency input

**Display Rule:** Shown for cash gifts.

**Validation:** Required for cash gifts. Must be greater than zero.

**4.6. Percentage Share**

**Label:** Percentage Share  
**Field Type:** Percentage input

**Display Rule:** Shown for percentage gifts.

**Validation:** Required for percentage gifts. Must be greater than 0% and not exceed 100%.

**4.7. Backup Recipient**

**Label:** Backup Recipient  
**Field Type:** Beneficiary selector

**Validation:** Optional but recommended.

**Helper Text:** “Choose who should receive this gift if the original beneficiary cannot receive it.”

**4.8. Liability Treatment**

**Label:** Linked Liability Treatment  
**Field Type:** Radio buttons / dropdown

**Display Rule:** Shown if a linked debt, mortgage, or obligation exists.

**Options:**

● Beneficiary receives the asset subject to the liability  
● Liability should be repaid from the estate before transfer  
● Include the asset in the residual estate instead  
● Not sure — legal review recommended

**Helper Text:** “Some assets have debts or obligations attached. Record how you want these handled, where legally permitted.”

**4.9. Notes & Instructions**

**Label:** Notes & Instructions  
**Field Type:** Long text area

**Placeholder:** “Add any details, wishes, or conditions relating to this gift.”

**Validation:** Optional.

**4.10. Conditional Gift Details**

**Label:** Condition  
**Field Type:** Long text area

**Display Rule:** Shown only when Conditional gift is selected.

**Placeholder:** “Describe the condition that should apply to this gift.”

**Warning:** “Some conditions may not be legally enforceable. Legal review is recommended.”

**4.11. Add Gift Button**

**Button Label:**

  - Add Gift

**Action:** Opens gift creation form.

**4.12. Remove Gift Button**

**Button Label:** Remove Gift

**Action:** Shows confirmation modal.

**Modal Text:** “Removing this gift may affect your residual estate distribution. Do you want to continue?”

**5. SAVE LOGIC**

Save validates:

● Gift type selected  
● Beneficiary selected  
● Asset selected where required  
● Amount entered for cash gifts  
● Percentage entered for percentage gifts  
● Linked liability reviewed where applicable  
● Ownership warnings acknowledged  
● Cross-border warnings acknowledged

On success:

● Save gift instructions  
● Update residual estate calculation  
● Update item count in Will Header  
● Trigger regeneration if information changed

**6. SYSTEM-LEVEL LOGIC**

**6.1. Asset Availability**

Assets marked as:

● Excluded  
● May pass outside Will  
● Trust-held  
● Beneficiary-designated  
● Jointly owned

should display additional warnings before they can be selected.

**6.2. Residual Estate Dependency**

Specific gifts reduce the estimated residual estate.

**6.3. Regeneration Trigger**

Adding, removing, or editing a gift triggers regeneration.

**7. NOTIFICATIONS / UX COPY**

**Joint Ownership Warning:****  
**“You selected an asset that is jointly owned. Depending on how it is owned, it may not pass under your Will.”

**Mortgage Warning:****  
**“You selected a property with a mortgage. Consider whether the beneficiary receives the property subject to the mortgage or whether other estate funds should be used to repay it.”

**Foreign Asset Warning:****  
**“You selected an asset located outside the Will jurisdiction. Legal advice is recommended.”

**Conditional Gift Warning:****  
**“Some gift conditions may not be legally enforceable. Legal review is recommended.”

**Gift Updated:****  
**“Your gift instructions have changed. Regenerate your Will to reflect the latest distribution.”

**Card X. RESIDUAL ESTATE**  
**Location:** My Plan → Will → Manage Will → Card 10

**Title:** Residual Estate

**Subtitle:** Review how the remainder of your estate should be distributed.

**Narrative:** ”This card stores the instructions for distributing the residual estate: everything left after debts, taxes, expenses, and specific gifts have been dealt with. Naming residual beneficiaries helps prevent gaps and ensures that any property not specifically allocated elsewhere is still distributed according to the PlanOwner’s wishes.”

**1. PURPOSE & UX PRINCIPLES**

The Residual Estate card is the gap-prevention layer of the Will.

It consolidates:

● Residual beneficiaries  
● Equal or custom distribution shares  
● Backup beneficiaries  
● Predeceased beneficiary instructions  
● Residual estate estimate  
● Percentage validation  
● Protected-heir warnings

This card directly powers:

● Residual estate clauses  
● Distribution completeness  
● Percentage validation  
● Backup distribution rules  
● Legal review recommendations  
● Regeneration prompts

UX Roles of the Card

**Gap Prevention Layer****  
**Ensures assets not covered by specific gifts still have a distribution route.

**Distribution Validator****  
**Checks that residual estate percentages total 100%.

**Fallback Logic Provider****  
**Records what should happen if a residual beneficiary dies before the PlanOwner.

**2. STATES OF THE CARD**

**2.1. Collapsed State**

**Title:** Residual Estate  
**Subtitle:** Review how the remainder of your estate should be distributed.  
**Caret icon:** ˅

**Behaviour:** No beneficiary names or percentages are shown in collapsed state.

Optional badges:

● Complete  
● Missing beneficiary  
● Percentages do not total 100%  
● Legal review recommended

**2.2. Expanded View — Read Mode**

Sections displayed:

● Estimated Residual Estate  
● Residual Beneficiary List  
● Distribution Method  
● Backup Beneficiaries  
● Predeceased Beneficiary Instructions  
● Validation Status  
● Reserved-Share Warning

**3. EDIT MODE**

Triggered by pencil icon.

The PlanOwner can:

● Add residual beneficiaries  
● Remove residual beneficiaries  
● Choose equal shares or custom percentages  
● Set backup beneficiaries  
● Choose predeceased beneficiary instructions  
● Acknowledge warnings

Unsaved changes attempt → “Unsaved Changes” modal.

**4. FIELD-BY-FIELD SPECIFICATION**

**4.1. Estimated Residual Estate**

**Label:** Estimated Residual Estate  
**Field Type:** Read-only calculated value

**Display Examples:**

● €180,000  
● Not calculated  
● Estimate incomplete

**Calculation Uses:**

● Included estate assets  
● Liabilities  
● Specific gifts  
● Estimated taxes and expenses, if captured  
● Excluded or non-estate assets

**Helper Text:**

“This is an estimate based on the information stored in PlanAfter. It may not reflect final legal, tax, or market values.”

**4.2. Residual Beneficiaries**

**Label:** Who receives the residual estate?  
**Field Type:** Beneficiary selector / table

**Columns:**

● Beneficiary  
● Relationship / type  
● Share  
● Backup beneficiary  
● Status  
● Action

**Validation:** At least one residual beneficiary is required.

**4.3. Distribution Method**

**Label:** How should the residual estate be divided?  
**Field Type:** Radio buttons

**Options:**

● Equal shares  
● Custom percentages

**Validation:** Required.

**4.4. Percentage Share**

**Label:** Percentage Share  
**Field Type:** Percentage input

**Display Rule:** Appears only if Custom percentages is selected.

**Validation:**

● Each percentage must be greater than 0%  
● Total must equal 100%

**Inline Error:** “Residual estate percentages must total 100%.”

**4.5. Backup Beneficiary**

**Label:** Backup Beneficiary  
**Field Type:** Beneficiary selector

**Validation:** Optional but recommended.

**4.6. Predeceased Beneficiary Instruction**

**Label:** What happens if a beneficiary dies before you?  
**Field Type:** Radio buttons

**Options:**

● Their share goes to their children  
● Their share goes to the remaining beneficiaries  
● Their share goes to a named backup beneficiary  
● Apply jurisdiction default rules  
● Not sure

**Validation:** Required or expressly acknowledged as Not sure.

**Helper Text:** “Recording a fallback helps avoid gaps if a beneficiary cannot inherit.”

**5. SAVE LOGIC**

Save validates:

● At least one residual beneficiary selected  
● Distribution method selected  
● Percentages total 100%, where applicable  
● Backup scenario selected or acknowledged  
● Protected-heir warnings acknowledged

On success:

● Save residual estate instructions  
● Update completeness status  
● Trigger regeneration if information changed

**6. SYSTEM-LEVEL LOGIC**

**6.1. Residual Calculation**

The estimate updates when:

● Assets change  
● Liabilities change  
● Specific gifts change  
● Asset inclusion status changes

**6.2. Reserved-Share Check**

If selected distributions may conflict with protected-heir rules:

● Show legal review warning  
● Store warning acknowledgement  
● Flag legal review recommendation

**6.3. Regeneration Trigger**

Any change to residual estate distribution triggers regeneration.

**7. NOTIFICATIONS / UX COPY**

**No Residual Beneficiary:****  
**“Please select at least one residual beneficiary to avoid gaps in your Will.”

**Percentage Error:****  
**“Residual estate percentages must total 100%.”

**Reserved-Share Warning:****  
**“Your selected jurisdiction may protect certain family members. Legal review is recommended before relying on this residual distribution.”

**Residual Estate Updated:****  
**“Your residual estate instructions have changed. Regenerate your Will to reflect the latest distribution.”

  

**Card XI. SPECIAL INSTRUCTIONS**

  
**Location:** My Plan → Will → Manage Will → Card 11

**Title:** Special Instructions

**Subtitle:** Add or review personal notes, explanations, and additional wishes.

**Narrative:** “This card allows the PlanOwner to record additional notes and instructions connected to the Will. These may include personal statements, explanations for particular decisions, wishes relating to sentimental items, or instructions about the timing and conditions of distributions.

Some instructions may not be legally enforceable. Where wording is legally sensitive, unclear, or conditional, PlanAfter should recommend professional legal review.”

**1. PURPOSE & UX PRINCIPLES**

The Special Instructions card is the flexible-notes layer of the Will.

It consolidates:

● Personal statements  
● Explanatory notes  
● Sentimental-item wishes  
● Timing wishes  
● Distribution conditions  
● Family messages  
● Other practical instructions

This card directly powers:

● Additional Will wording  
● Supporting notes  
● Legal review warnings  
● Regeneration prompts

**UX Roles of the Card**

**Flexible Expression Layer****  
**Gives the PlanOwner space to record wishes that do not fit inside structured fields.

**Legal Sensitivity Detector****  
**Flags wording that may be conditional, unclear, unlawful, or difficult to enforce.

**Personal Context Provider****  
**Allows the PlanOwner to explain the intention behind certain decisions.

**2. STATES OF THE CARD**

**2.1. Collapsed State**

**Title:** Special Instructions  
**Subtitle:** Add or review personal notes, explanations, and additional wishes.  
**Caret icon:** ˅

**Behaviour:**

No instruction text is shown in collapsed state.

Optional badges:

● Instructions added  
● No instructions  
● Legal review recommended

**2.2. Expanded View — Read Mode**

Sections displayed:

● Special Instructions  
● Supporting Notes  
● Legal Sensitivity Warnings  
● Last Updated

**3. EDIT MODE**

Triggered by pencil icon.

The PlanOwner can:

● Add instructions  
● Edit instructions  
● Remove instructions  
● Review warning prompts  
● Save a personal statement

Unsaved changes attempt → “Unsaved Changes” modal.

**4. FIELD-BY-FIELD SPECIFICATION**

**4.1. Special Instructions**

**Label:** Special Instructions  
**Field Type:** Long text area

**Placeholder:** “Write any additional wishes, notes, explanations, or instructions here.”

**Character Limit:** Recommended soft limit: 5,000 characters.

**Validation:** Optional.

**4.2. Instruction Category**

**Label:** Instruction Category  
**Field Type:** Dropdown

**Options:**

● Personal statement  
● Sentimental item  
● Distribution timing  
● Conditional distribution  
● Family message  
● Practical instruction  
● Other

**Validation:** Optional but recommended if multiple instructions are added.

**4.3. Supporting Notes**

**Label:** Supporting Notes  
**Field Type:** Long text area

**Placeholder:** “Add any background information that may help explain this instruction.”

**Validation:** Optional.

**4.4. Legal Review Acknowledgement**

**Label:** Legal Review Acknowledgement  
**Field Type:** Checkbox

**Display Rule:** Shown when potentially sensitive wording is detected.

**Text:** “I understand that this instruction may require professional legal review before it can be relied on.”

**5. SAVE LOGIC**

Save validates:

● Character limit  
● Required acknowledgement where a warning is shown  
● Instruction content is stored with timestamp  
● Empty instruction blocks are removed

On success:

● Save special instructions  
● Update Will data snapshot  
● Trigger regeneration if instructions changed

**6. SYSTEM-LEVEL LOGIC**

**6.1. Sensitive Instruction Detection**

The system should flag wording involving:

● Conditions attached to gifts  
● Age restrictions  
● Excluding close family members  
● Instructions involving minors  
● Trust-like arrangements  
● Potentially unlawful conditions  
● Contradictory instructions

**6.2. Regeneration Trigger**

Changing instructions triggers regeneration.

**7. NOTIFICATIONS / UX COPY**

**Legal Review Warning:****  
**“Some special instructions may not be legally enforceable. Professional legal review is recommended.”

**Character Limit Warning:****  
**“You have reached the recommended character limit.”

**Instructions Updated:****  
**“Your special instructions have changed. Regenerate your Will to include the latest wording.”

**Card XII. VERSION HISTORY & UPLOADS**  
**Location:** My Plan → Will → Manage Will → Card 12

**Title:** Version History & Uploads

**Subtitle:** View, compare, upload, and manage all versions of your Will.

**Narrative:** “This card stores the complete document history for the Will. It includes PlanAfter-generated drafts, regenerated versions, uploaded existing Wills, signed copies, legalised copies, certificates, and related supporting files. It allows the PlanOwner to identify the current active Will while preserving previous versions for auditability and later review.

All Will files stored in this card should also be stored in the Vault.”

**1. PURPOSE & UX PRINCIPLES**

The Version History & Uploads card is the document-management layer of the Will.

It consolidates:

● Generated Will drafts  
● Regenerated drafts  
● Uploaded existing Wills  
● Signed copies  
● Legalised copies  
● Notary certificates  
● Supporting documents  
● Version metadata  
● Current active version  
● Superseded versions  
● Revoked versions

This card directly powers:

● Auditability  
● Version control  
● Active Will selection  
● Vault storage  
● Download access  
● Upload workflows  
● Legal completion tracking

**UX Roles of the Card**

**Document Archive****  
**Stores every generated and uploaded Will-related file.

**Version Control Layer****  
**Makes it clear which Will is active and which versions are historical.

**Audit Trail****  
**Preserves creation dates, sources, statuses, and user actions.

**Vault Bridge****  
**Synchronises Will documents with secure Vault storage.

**2. STATES OF THE CARD**

**2.1. Collapsed State**

**Title:** Version History & Uploads  
**Subtitle:** View, compare, upload, and manage all versions of your Will.  
**Caret icon:** ˅

**Behaviour:** No filenames or sensitive metadata are shown in collapsed state.

Optional badges:

● \[Number\] versions  
● Current version available  
● Signed copy uploaded  
● Regeneration recommended

**2.2. Expanded View — Read Mode**

**A. Header Area**

Narrative text shown once:

“This card stores all generated and uploaded Will versions. Your current active Will is clearly marked, while previous documents remain available for audit and review.”

**B. Upload Button**

Top-right upload icon or button → opens Upload Will modal.

**C. Sections Displayed in Read Mode**

● Current Active Will  
● Version History Table  
● Uploaded Files  
● Signed / Legalised Copies  
● Supporting Documents  
● Vault Storage Status

**3. EDIT MODE**

There is no traditional full-card Edit Mode.

Each document row has controlled actions:

● View  
● Download  
● Upload related file  
● Add notes  
● Mark as Current  
● Mark as Superseded  
● Mark as Revoked  
● Archive  
● Delete upload, where permitted

Actions that change the active version require confirmation.

**4. FIELD-BY-FIELD SPECIFICATION**

**4.1. Current Active Will**

**Label:** Current Active Will  
**Field Type:** Highlighted document row / card

**Displayed Information:**

● Version number  
● Document name  
● Date created or uploaded  
● Source  
● Document status  
● Legal completion status  
● File type  
● Jurisdiction  
● Language  
● Vault storage status

**Status Badge:** Current Active Will

**4.2. Version History Table**

**Field Type:** Table

**Columns:**

● Version number  
● Date created / uploaded  
● Source  
● Document status  
● Legal completion status  
● File type  
● Created / uploaded by  
● Notes  
● Action

**4.3. Source**

**Label:** Source  
**Field Type:** Status badge

**Options:**

● Created in PlanAfter  
● Regenerated in PlanAfter  
● Uploaded by user  
● Signed copy uploaded  
● Legalised copy uploaded  
● Supporting document uploaded

**4.4. Document Status**

**Label:** Document Status  
**Field Type:** Status badge

**Options:**

● Draft generated  
● Ready for legal review  
● Requires signing  
● Signed copy uploaded  
● Marked final  
● Superseded  
● Revoked  
● Archived

**4.5. File Type**

**Label:** File Type  
**Field Type:** Status field

**Options:**

● PDF  
● DOCX  
● Plain-language summary  
● Signed copy  
● Legalised copy  
● Certificate  
● Notary note  
● Scanned document  
● Other

**4.6. Notes**

**Label:** Notes  
**Field Type:** Text area

**Placeholder:** “Add any notes about this document version.”

**Validation:** Optional.

**4.7. View Button**

**Button Label:** View

**Action:** Opens document preview.

**4.8. Download Button**

**Button Label:** Download

**Action:** Downloads the selected document.

**4.9. Mark as Current Button**

**Button Label:** Mark as Current

**Action:** Opens confirmation modal.

**Modal Title:** “Set as Current Active Will?”

**Modal Text:** “Would you like this version to be treated as your current active Will in PlanAfter? Your previous active version will remain available in Version History & Uploads.”

**Buttons:**

● Set as Current  
● Cancel

**4.10. Mark as Superseded Button**

**Button Label:** Mark as Superseded

**Action:** Marks the selected version as replaced by another Will.

**Confirmation Text:** “This Will version will remain stored but will no longer be treated as current.”

**4.11. Mark as Revoked Button**

**Button Label:** Mark as Revoked

**Action:** Marks the selected Will as revoked.

**Confirmation Text:** “Mark this Will as revoked only if it should no longer be treated as active. This action does not replace any jurisdiction-specific legal steps that may be required to revoke a Will.”

**4.12. Upload Will Button**

**Button Label:** Upload Will

**Action:** Opens upload modal.

**Accepted File Types:**

● PDF  
● DOCX  
● JPG  
● PNG  
● Other supported document formats

**4.13. Upload Modal Fields**

**Modal Title:** Upload Will

**Fields:**

● Upload file  
● Upload type  
● Version name  
● Date signed, if applicable  
● Jurisdiction  
● Language  
● Legal completion status  
● Where the original is held  
● Notes

**Upload Type Options:**

● Existing Will  
● Replacement Will  
● Signed copy  
● Legalised copy  
● Notary certificate  
● Supporting document  
● Other

**Buttons:**

● Upload  
● Cancel

**4.14. Vault Storage Status**

**Label:** Vault Storage  
**Field Type:** Status badge

**Options:**

● Stored in Vault  
● Uploading  
● Storage failed  
● Not stored

**Rules:** All generated and uploaded Will files should be stored in the Vault.

**5. SAVE LOGIC**

Controlled actions validate:

● File type supported  
● Required metadata entered  
● Upload completed successfully  
● Active version confirmation completed  
● Previous active version status updated where applicable  
● Vault storage completed or retry initiated

On success:

● Add document to Version History  
● Store document in Vault  
● Update Last Updated field in Will Header  
● Update Current Will Source if active version changes  
● Update Legal Completion Status where applicable

**6. SYSTEM-LEVEL LOGIC**

**6.1. Version Numbering**

Each generated or regenerated Will receives a new sequential version number.

Example:

● Version 1  
● Version 2  
● Version 3

Uploaded Wills may also receive a version number or upload reference.

**6.2. Active Will Logic**

Only one Will version should be marked as current active Will at a time.

**6.3. Historical Retention**

Previous versions remain available unless:

● Deleted where permitted  
● Archived  
● Subject to retention rules

**6.4. Vault Synchronisation**

All files should be stored both:

● In Version History & Uploads  
● In the Vault

**7. NOTIFICATIONS / UX COPY**

**Upload Successful:****  
**“Your Will has been uploaded. You can find it in Version History & Uploads and in the Vault.”

**New Version Generated:****  
**“Your new Will version has been generated. You can find it in Version History & Uploads and in the Vault.”

**Active Will Updated:****  
**“This version is now marked as your current active Will.”

**Superseded Version:****  
**“This Will version has been marked as superseded.”

**Vault Upload Failed:****  
**“We could not store this file in the Vault. Please try again.”

**Card XIII. LEGALISATION INSTRUCTIONS**  
**Location:** My Plan → Will → Manage Will → Card 13

**Title:** Legalisation Instructions

**Subtitle:** Review the steps required to make your Will legally effective.

**Narrative:** “This card provides jurisdiction-specific guidance for signing, witnessing, notarising, registering, storing, and recording the Will. It explains that a generated Will draft may not yet be legally valid and allows the PlanOwner to record legalisation details, upload signed or legalised copies, and mark the current Will as final.

The instructions shown depend on the selected jurisdiction and the type of Will the PlanOwner intends to complete.”

**1. PURPOSE & UX PRINCIPLES**

The Legalisation Instructions card is the legal-completion guidance layer for the Will.

It consolidates:

● Selected jurisdiction  
● Legalisation method  
● Signing requirements  
● Witnessing requirements  
● Notarisation requirements  
● Registration requirements  
● Storage details  
● Signed-copy upload  
● Legalised-copy upload  
● Legalisation metadata  
● Final-status confirmation

This card directly powers:

● Legal completion status  
● Jurisdiction-specific guidance  
● Signed-copy storage  
● Notary-detail storage  
● Final Will status  
● Legalisation reminders

**UX Roles of the Card**

**Completion Guide****  
**Explains the steps required after draft generation.

**Legalisation Tracker****  
**Records whether signing, witnessing, notarisation, or registration steps have been completed.

**Document Upload Path****  
**Allows the PlanOwner to upload signed or legalised copies.

**Finalisation Gatekeeper****  
**Controls when the Will may be marked as final.

**2. STATES OF THE CARD**

**2.1. Collapsed State**

**Title:** Legalisation Instructions  
**Subtitle:** Review the steps required to make your Will legally effective.  
**Caret icon:** ˅

**Behaviour:**

Only a status badge may appear in collapsed state.

**Status Badge Options:**

● Not started  
● Requires signing  
● Signed copy uploaded  
● Legalised copy uploaded  
● Marked final

**2.2. Expanded View — Read Mode**

**A. Header Area**

Narrative text shown once:

“Your draft may not yet be legally valid. Follow the steps required in your selected jurisdiction and upload any signed or legalised copies when available.”

**B. Edit Icon**

Top-right pencil icon → opens legalisation metadata Edit Mode.

**C. Sections Displayed in Read Mode**

● Selected Jurisdiction  
● Legalisation Method  
● Legalisation Status  
● Jurisdiction-Specific Instructions  
● Signed / Legalised Copy  
● Legalisation Details  
● Original Document Location  
● Mark as Final Button

**3. EDIT MODE**

Triggered by pencil icon or Record Legalisation Details button.

The PlanOwner can:

● Choose legalisation method  
● Record signing date  
● Record signing location  
● Record notary details  
● Record witness details  
● Record registration details  
● Record where the original is held  
● Add notes  
● Upload signed or legalised documents

Unsaved changes attempt → “Unsaved Changes” modal.

**4. FIELD-BY-FIELD SPECIFICATION**

**4.1. Selected Jurisdiction**

**Label:** Selected Jurisdiction  
**Field Type:** Read-only summary field

**Source:** Jurisdiction card.

**Helper Text:** “Legalisation instructions are based on your selected jurisdiction.”

**4.2. Legalisation Method**

**Label:** Legalisation Method  
**Field Type:** Card selector / radio buttons

**Options for Bulgaria:**

● Personally Handwritten Will  
● Notarised Will

**Validation:** Required before recording finalisation details.

**4.3. Legalisation Status**

**Label:** Legalisation Status  
**Field Type:** Status badge

**Options:**

● Not started  
● Requires signing  
● Signed copy uploaded  
● Legalised copy uploaded  
● Marked final

**4.4. Jurisdiction-Specific Instructions**

**Label:** Next Steps  
**Field Type:** Read-only step list

**Display Rule:** Instructions change according to jurisdiction and selected legalisation method.

**4.5. Bulgaria — Personally Handwritten Will**

**Card Title:** Personally Handwritten Will

**Guidance Text:** “To complete a personally handwritten Will, you must write the Will entirely by hand yourself. Do not type it. Do not print the PlanAfter draft and sign it. Do not ask someone else to write it for you.”

**Steps:**

1.  Review the generated draft carefully.
2.  Write the Will entirely by hand yourself.
3.  Add the date by hand.
4.  Sign personally below the testamentary provisions.
5.  Decide where the original Will should be kept.
6.  Record the storage location in PlanAfter.
7.  Upload a copy or record any relevant storage details.

**Storage Options:**

● Kept by the PlanOwner  
● Kept by a trusted third party  
● Kept by an executor  
● Deposited with a notary in a sealed envelope  
● Other

**Important Notice:** “Following the death of the PlanOwner, the Will must be officially announced by a notary for it to have legal standing.”

**4.6. Bulgaria — Notarised Will**

**Card Title:** Notarised Will

**Guidance Text:** “A notarised Will must be completed personally before a notary and in the presence of two witnesses.”

**Steps:**

1.  Review the PlanAfter draft.
2.  Arrange a meeting with a notary.
3.  Attend personally.
4.  Arrange two witnesses.
5.  Declare your Will orally to the notary.
6.  Review the version read aloud by the notary.
7.  Sign together with the witnesses and notary.
8.  Ensure the notary registers and stores the Will.
9.  Upload a copy, certificate, or notary details to PlanAfter.

**4.7. Date Signed**

**Label:** Date Signed  
**Field Type:** Date picker

**Validation:** Required if Signed copy uploaded or Marked final is selected.

**4.8. Location Signed**

**Label:** Location Signed  
**Field Type:** Text input

**Placeholder:** “Enter the city, notary office, or other signing location.”

**Validation:** Optional unless required by jurisdiction.

**4.9. Notary Name**

**Label:** Notary Name  
**Field Type:** Text input

**Display Rule:** Shown for notarised Wills or notary deposits.

**4.10. Notary Office**

**Label:** Notary Office  
**Field Type:** Text input

**Display Rule:** Shown for notarised Wills or notary deposits.

**4.11. Witness Names**

**Label:** Witness Names  
**Field Type:** Repeatable text inputs

**Display Rule:** Shown where witnesses are required.

**Button Label:**

  - Add Witness

**4.12. Registration / Reference Details**

**Label:** Registration / Reference Details  
**Field Type:** Text input

**Placeholder:** “Enter any registration number, reference, or certificate details.”

**Validation:** Optional unless required by jurisdiction.

**4.13. Where the Original Is Held**

**Label:** Where Is the Original Will Held?  
**Field Type:** Dropdown + optional text field

**Options:**

● With the PlanOwner  
● With a trusted person  
● With an executor  
● With a notary  
● In secure storage  
● Other

**Validation:** Recommended.

**4.14. Notes**

**Label:** Notes  
**Field Type:** Long text area

**Placeholder:** “Add any additional details about signing, storage, registration, or legalisation.”

**4.15. Upload Signed or Legalised Copy Button**

**Button Label:** Upload Signed or Legalised Copy

**Action:** Opens upload modal.

**Upload Type Options:**

● Signed copy  
● Legalised copy  
● Notary certificate  
● Supporting document

**4.16. Record Legalisation Details Button**

**Button Label:** Record Legalisation Details

**Action:** Opens Edit Mode.

**4.17. Mark as Final Button**

**Button Label:** Mark as Final

**Button State:** Enabled only after:

● A signed or legalised copy has been uploaded; or  
● Required legalisation details have been recorded

**Action:** Opens confirmation modal.

**Modal Title:** “Mark Will as Final?”

**Modal Text:** “Marking this Will as final means PlanAfter will treat it as your current active Will. You can replace or supersede it later if needed.”

**Buttons:**

● Mark as Final  
● Cancel

**5. SAVE LOGIC**

Save validates:

● Legalisation method selected  
● Date signed entered where required  
● Jurisdiction-specific required fields completed  
● File uploaded where applicable  
● Storage location recorded or acknowledged  
● Finalisation confirmation completed

On success:

● Save legalisation details  
● Update Legal Completion Status  
● Store uploaded documents in Version History & Uploads  
● Store uploaded documents in Vault  
● Update Will Header  
● Record audit log entry

**6. SYSTEM-LEVEL LOGIC**

**6.1. Jurisdiction Dependency**

Legalisation instructions update automatically if jurisdiction changes.

**6.2. Regeneration Dependency**

If a Will is regenerated after a previous version was signed or marked final:

● New version receives Requires signing status  
● Previous signed version remains in Version History  
● User is reminded that the regenerated Will must be legalised again

**6.3. Final Status Logic**

Only one Will version should be marked as current final active Will at a time.

**7. NOTIFICATIONS / UX COPY**

**Draft Not Yet Legalised:****  
**“Your Will draft has been generated, but it may not yet be legally valid. Follow the legalisation steps required in your jurisdiction.”

**Signed Copy Uploaded:****  
**“Your signed Will copy has been uploaded and stored in Version History & Uploads and in the Vault.”

**Final Status Confirmed:****  
**“Your Will has been marked as final.”

**Regenerated Will Warning:****  
**“You generated a new Will version. Any previous signing or legalisation steps may need to be completed again.”

**Missing Legalisation Details:****  
**“Add the required signing or legalisation details before marking this Will as final.”

  
  
  

# Trust  

  
  

# Power of Attorney  

  
  

# Guardianship Directive  

  
  

# Advanced Directive  

  