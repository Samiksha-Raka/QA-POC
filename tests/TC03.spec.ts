import { test, expect } from '@playwright/test';

// --- START: CONFIGURATION ---
// Please fill in the details for your test environment
const USER_USERNAME = 'tracy.berry@freshworks.com.uat';
const USER_PASSWORD = 'Test@12345';
const CRM_OP_USERNAME = 'udayasree.annavaram@vnd.freshworks.com.uat';
const CRM_OP_PASSWORD = 'Salesforce@0001';
const ACCOUNT_NAME = 'Pr2';
// --- END: CONFIGURATION ---

test.describe('TAM Addition/Modification Request Flow', () => {
  test('should submit, approve, and verify a TAM modification request', async ({ page }) => {
    // Set a longer timeout to accommodate multiple manual login steps
    test.setTimeout(300000); // 5 minutes

    // --- Step 1: Login as Standard User ---
    console.log('Step 1: Logging in as the standard user...');
    await page.goto("https://freshworks--uat.sandbox.my.salesforce.com/");


    await page.locator('#username').fill(USER_USERNAME);
    await page.locator('#password').fill(USER_PASSWORD);
    await page.locator('#Login').click();

    // MANUAL STEP: Pause for identity verification.
    // console.log('Pausing for manual identity verification. Complete the login, then click "Resume".');

    await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ timeout: 60000 });
    console.log('Login successful.');
    await page.pause();
    await page.getByRole('link', { name: 'Accounts' }).click();
    await page.locator("//li[@class='slds-button slds-button--neutral slds-button_neutral']//a/div[text()='New']").click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(3000);

    await page.locator("//input[@name='Name']").click();
    await page.locator('input[name="Name"]').fill(ACCOUNT_NAME);

    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });

    await page.locator("//h2[@class='header slds-modal__title slds-hyphenate slds-text-heading_medium']//following::button[text()='Save']").click();

    await page.waitForTimeout(5000);
    // --- Step 2-4: Navigate to Account and Initiate Request ---
    console.log('Step 2 & 3: Navigating to account: ${ACCOUNT_NAME}...');

    console.log('Step 4: Clicking on "Submit TAM Addition/Modification Request"...');
    // In Salesforce, dropdown actions are often under a "Show more actions" button.
    await page.getByRole('button', { name: 'Show more actions' }).click();
    await page.getByRole('menuitem', { name: 'Submit TAM Addition/Modification Request' }).click();

    // --- Step 5: Fill and Submit the TAM Form ---
    console.log('Step 5: Filling out the TAM request form...');
    // The modal/form should now be visible.
    await expect(page.getByRole('heading', { name: 'Submit TAM Addition/Modification Request' })).toBeVisible();

    // --- Define Locators for all fields for clarity ---
    const tamAccountNameInput = page.locator("//span[text()='TAM Account Name']/ancestor::div[contains(@class, 'slds-form-element')]//input");
    const tamCountryDropdown = page.locator("//span[text()='TAM Country']/ancestor::div[contains(@class, 'uiInput--select')]//a");
    const tamWebsiteInput = page.locator("//span[text()='TAM Website']/ancestor::div[contains(@class, 'slds-form-element')]//input");
    const tamStateInput = page.locator("//span[text()='TAM State']/ancestor::div[contains(@class, 'slds-form-element')]//input");
    const tamCompanySizeInput = page.locator("//span[text()='TAM Company Size']/ancestor::div[contains(@class, 'slds-form-element')]//input");
    const tamCityInput = page.locator("//span[text()='TAM City']/ancestor::div[contains(@class, 'slds-form-element')]//input");
    //    const tamEnrichedCompanySizeRangeDropdown = page.locator("//span[text()='TAM Enriched Company Size Range']/ancestor::div[contains(@class, 'uiInput--select')]");
    const tamEnrichedCompanySizeRangeDropdown = page.locator("a:text('--None--')").nth(1);
    const tamZipcodeInput = page.locator("//span[text()='TAM Zipcode']/ancestor::div[contains(@class, 'slds-form-element')]//input");
    const tamIndustryDropdown = page.locator("//span[text()='TAM Industry']/ancestor::div[contains(@class, 'uiInput--select')]//a");
    //    const tamSourceOfChangeDropdown = page.locator("//span[text()='TAM Source of Change']/ancestor::div[contains(@class, 'uiInput--select')]//a");
    const tamSourceOfChangeDropdown = page.locator("a:text('--None--')").nth(0);
    const tamCommentsTextarea = page.locator("//span[text()='TAM comments']/ancestor::div[contains(@class, 'slds-form-element')]//textarea");
    const saveButton = page.getByRole('button', { name: 'Save' });


    // --- 1. Fill Text and Number Fields ---
    console.log('Filling in text fields...');
    //    await tamAccountNameInput.fill('Global Tech Innovations');
    await tamWebsiteInput.fill('https://www.globaltech.com');
    await tamStateInput.fill('California');
    await tamCompanySizeInput.fill('5500');
    await tamCityInput.fill('San Francisco');
    await tamZipcodeInput.fill('94105');
    await tamCommentsTextarea.fill('Initial approval request for a new strategic account.');


    // --- 2. Handle Picklist (Dropdown) Fields ---
    // The pattern is: click the dropdown, then click the desired option from the list that appears.
    console.log('Selecting values from dropdowns...');

    // Select TAM Country
    await tamCountryDropdown.click();

    await page.locator("div.select-options li > a[title='United States']").click();
    await page.pause();
    // Select TAM Industry
    await tamIndustryDropdown.click();
    // await page.locator("//a[text()='Education']").click();
    await page.locator("//a[@role='option' and @title='Financial Services']").click();
    // Select TAM Enriched Company Size Range
    await tamEnrichedCompanySizeRangeDropdown.click();
    // await page.locator("//a[@title='Education Other']").click();
    await page.locator("//a[text()='Banks']").click();
    // Select TAM Source of Change
    await tamSourceOfChangeDropdown.click();
    await page.locator("//a[@title='Clay']").click();

    await page.pause();

    await saveButton.click();
    await page.waitForTimeout(5000);

    // --- Step 7 (Part 1): Logout and Login as Approver ---
    console.log('Logging out as standard user...');
    await page.locator("//span[@class='photoContainer forceSocialPhoto']").click();
    await page.getByRole('link', { name: 'Log Out' }).click();

    console.log('Step 7 (Part 2): Logging in as CRM OP user...');
    await expect(page.locator('#username')).toBeVisible();
    await page.locator('#username').fill(CRM_OP_USERNAME);
    await page.locator('#password').fill(CRM_OP_PASSWORD);
    await page.locator('#Login').click();


    console.log('Pausing for approver identity verification. Complete the login, then click "Resume".');

    await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ timeout: 60000 });
    console.log('Approver login successful.');


    // --- Step 8: Verify Fields are Updated ---
    // await page.pause();
    console.log('Step 2 & 3: Navigating to account: ${ACCOUNT_NAME}');
    await page.getByRole('link', { name: 'Accounts' }).click();
    await page.waitForTimeout(5000);
    await page.locator('button.slds-button.slds-button_neutral.search-button').click();

    await page.locator('lightning-input input.slds-input[type="search"][placeholder="Search..."]').fill('Pr2');

    await page.keyboard.press('Enter');

    await page.locator("//a[text()='Pr2']").click();
    // await page.locator("//a[@id='flexipage_tab__item']").click();
    await page.locator('(//li[@title="Details"]/following-sibling::li[@title="Related"]//a[@data-label="Related"])[1]').click();
    await page.waitForTimeout(5000);
    await page.locator("//span[@title='Account Field History Trackings']").click();

    const tamStateSecondValue = await page.locator(
      "(//th[@data-label='Field Name']//span[text()='TAM State']/ancestor::tr//td[@data-label='New Value']//span[@title])[2]"
    ).textContent();

    console.log('Second TAM State value:', tamStateSecondValue);


    //    await expect(page.locator("//span[text()='TAM Website']/ancestor::div[contains(@class, 'slds-form-element')][1]//*[name()='lightning-formatted-url']")).toHaveText('https://www.globaltech.com');
    await expect(page.locator(" (//div[@class='slds-truncate']//following::span[@title='California'])[2]")).toHaveText('California');
    await expect(page.locator("//div[@class='slds-truncate']//span[@title='5500']")).toHaveText('5500');
    await expect(page.locator("(//div[@class='slds-truncate']//span[@title='San Francisco'])[2]")).toHaveText('San Francisco');
    await expect(page.locator("//div[@class='slds-truncate']//span[@title='94105']")).toHaveText('94105');
    await expect(page.locator("(//div[@class='slds-truncate']//span[@title='United States'])[2]")).toHaveText('United States');
    await expect(page.locator("//div[@class='slds-truncate']//span[@title='Clay']")).toHaveText('Clay');
    // --- END OF REPLACEMENT BLOCK ---
    console.log('Verified that the TAM fields have been updated successfully.');
    console.log('Test finished.');

  });
});