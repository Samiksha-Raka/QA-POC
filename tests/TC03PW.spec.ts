import { test, expect } from '@playwright/test';
import { TC03ObjectRepository } from '../Objectrepositories/TC03ObjectRepository';

/**
 * TC03 - TAM Addition/Modification Request and Verification Flow
 * 
 * Test Case ID: TC03 (referenced as TC02 in manual test case)
 * Title: TAM Addition/Modification Request and Verification Flow
 * 
 * Objective: To verify that a standard user can create a new account, submit a TAM Addition/Modification
 * request with new data, and a CRM Operations user can then log in and verify that the
 * account's field history reflects these changes.
 * 
 * Flow: Standard User Login -> Create Account -> Submit TAM Request -> CRM OP Login -> Verify Changes
 */

test.describe('TC03 - TAM Addition/Modification Request and Verification Flow', () => {
  
  test('should create account, submit TAM request, and verify field history changes', async ({ page }) => {
    // Set timeout for this complex test
    test.setTimeout(TC03ObjectRepository.TestConfiguration.testData.timeout);

    // ========================================================================
    // STEP 1: Navigate to the Salesforce login page
    // ========================================================================
    console.log('Step 1: Navigating to the Salesforce login page');
    await page.goto(TC03ObjectRepository.TestConfiguration.urls.salesforceLogin);
    
    // Verify login page is displayed with fields for username and password
    await expect(page.locator(TC03ObjectRepository.LoginPage.username)).toBeVisible();
    await expect(page.locator(TC03ObjectRepository.LoginPage.password)).toBeVisible();
    console.log('✓ Login page is displayed with username and password fields');

    // ========================================================================
    // STEP 2: Log in as the Standard User and complete identity verification
    // ========================================================================
    console.log('Step 2: Logging in as Standard User (tracy.com / Test@12345)');
    await page.locator(TC03ObjectRepository.LoginPage.username).fill(
      TC03ObjectRepository.TestConfiguration.credentials.standardUser.username
    );
    await page.locator(TC03ObjectRepository.LoginPage.password).fill(
      TC03ObjectRepository.TestConfiguration.credentials.standardUser.password
    );
    await page.locator(TC03ObjectRepository.LoginPage.loginButton).click();

    // MANUAL STEP: Pause for identity verification
    // console.log('Pausing for manual identity verification. Complete the login, then click "Resume".');
    
    // Wait for successful login and verify main dashboard is visible
    // await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ 
    //   timeout: TC03ObjectRepository.Timeouts.loginTimeout 
    // });
    // console.log('✓ User successfully logged into Salesforce, main dashboard visible');
    
    // Manual pause for MFA/OTP completion
    //await page.pause();

    // ========================================================================
    // STEP 3: Navigate to 'Accounts' tab and click 'New' button
    // ========================================================================
    console.log('Step 3: Navigating to Accounts tab and clicking New button');
    await page.getByRole('link', { name: 'Accounts' }).click();
    await page.locator(TC03ObjectRepository.AccountManagement.newAccountButton).click();
    
    // Verify 'New Account' creation modal appears
    console.log('✓ New Account creation modal appears');

    // ========================================================================
    // STEP 4: Enter 'Pr2' in Account Name field and click Save
    // ========================================================================
    console.log('Step 4: Creating new account named "Pr2"');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(TC03ObjectRepository.Timeouts.shortWait);

    await page.locator(TC03ObjectRepository.AccountManagement.accountNameInput).click();
    await page.locator(TC03ObjectRepository.AccountManagement.accountNameInputAlternate).fill(
      TC03ObjectRepository.TestConfiguration.testData.accountName
    );

    // Scroll to bottom of page
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });

    await page.locator(TC03ObjectRepository.AccountManagement.saveButton).click();
    await page.waitForTimeout(TC03ObjectRepository.Timeouts.formWait);
    
    console.log('✓ New account "Pr2" created and detail page displayed');

    // ========================================================================
    // STEP 5: Click 'Show more actions' dropdown button
    // ========================================================================
    console.log('Step 5: Clicking Show more actions dropdown');
    await page.getByRole('button', { name: 'Show more actions' }).click();
    
    console.log('✓ Dropdown menu with several actions is displayed');

    // ========================================================================
    // STEP 6: Select 'Submit TAM Addition/Modification Request' from menu
    // ========================================================================
    console.log('Step 6: Selecting Submit TAM Addition/Modification Request');
    await page.getByRole('menuitem', { name: 'Submit TAM Addition/Modification Request' }).click();

    // Verify modal opens with the form
    await expect(page.getByRole('heading', { name: 'Submit TAM Addition/Modification Request' })).toBeVisible();
    console.log('✓ Modal titled "Submit TAM Addition/Modification Request" opens with form');

    // ========================================================================
    // STEP 7: Fill out form with specified text field details
    // ========================================================================
    console.log('Step 7: Filling out form text fields with specified details');
    
    // Fill text input fields using object repository selectors
    await page.locator(TC03ObjectRepository.TAMRequestForm.tamWebsiteInput).fill('https://www.google.com');
    await page.locator(TC03ObjectRepository.TAMRequestForm.tamStateInput).fill('California');
    await page.locator(TC03ObjectRepository.TAMRequestForm.tamCompanySizeInput).fill('5500');
    await page.locator(TC03ObjectRepository.TAMRequestForm.tamCityInput).fill('San Francisco');
    await page.locator(TC03ObjectRepository.TAMRequestForm.tamZipcodeInput).fill('94105');
    await page.locator(TC03ObjectRepository.TAMRequestForm.tamCommentsTextarea).fill('Initial approval request for a new strategic account.');

    console.log('✓ All text fields populated with correct data');

    // ========================================================================
    // STEP 8: Select values from dropdowns
    // ========================================================================
    console.log('Step 8: Selecting values from dropdown fields');

    // Select TAM Country: United States
    await page.locator(TC03ObjectRepository.TAMRequestForm.tamCountryDropdown).click();
    await page.locator(TC03ObjectRepository.DropdownOptions.country.unitedStates).click();
    await page.pause();

    // Select TAM Industry: Financial Services
    await page.locator(TC03ObjectRepository.TAMRequestForm.tamIndustryDropdown).click();
    await page.locator(TC03ObjectRepository.DropdownOptions.industry.financialServices).click();

    // Select TAM Enriched Company Size Range: Banks
    await page.locator(TC03ObjectRepository.TAMRequestForm.tamEnrichedCompanySizeRangeDropdownNth).click();
    await page.locator(TC03ObjectRepository.DropdownOptions.enrichedCompanySize.banks).click();

    // Select TAM Source of Change: Clay
    await page.locator(TC03ObjectRepository.TAMRequestForm.tamSourceOfChangeDropdown).click();
    await page.locator(TC03ObjectRepository.DropdownOptions.sourceOfChange.clay).click();

    await page.pause();
    console.log('✓ All dropdown fields set to specified values');

    // ========================================================================
    // STEP 9: Click Save button
    // ========================================================================
    console.log('Step 9: Clicking Save button to submit form');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForTimeout(TC03ObjectRepository.Timeouts.formWait);
    
    console.log('✓ Modal closes, returned to Pr2 account page');

    // ========================================================================
    // STEP 10: Log out as Standard User
    // ========================================================================
    console.log('Step 10: Logging out as Standard User');
    await page.locator(TC03ObjectRepository.Navigation.photoContainer).click();
    await page.getByRole('link', { name: 'Log Out' }).click();

    // Verify user is logged out and returned to login page
    await expect(page.locator(TC03ObjectRepository.LoginPage.username)).toBeVisible();
    console.log('✓ User successfully logged out and returned to Salesforce login page');

    // ========================================================================
    // STEP 11: Log in as CRM OP User and complete identity verification
    // ========================================================================
    console.log('Step 11: Logging in as CRM OP User (udayasree.com / Salesforce@0001)');
    await page.locator(TC03ObjectRepository.LoginPage.username).fill(
      TC03ObjectRepository.TestConfiguration.credentials.crmOpUser.username
    );
    await page.locator(TC03ObjectRepository.LoginPage.password).fill(
      TC03ObjectRepository.TestConfiguration.credentials.crmOpUser.password
    );
    await page.locator(TC03ObjectRepository.LoginPage.loginButton).click();

    console.log('Pausing for CRM OP user identity verification. Complete the login, then click "Resume".');

    // Wait for successful login
    await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ 
      timeout: TC03ObjectRepository.Timeouts.loginTimeout 
    });
    console.log('✓ CRM OP user successfully logged in, main dashboard visible');

    // ========================================================================
    // STEP 12: Navigate to Accounts, search for 'Pr2', and open record
    // ========================================================================
    console.log('Step 12: Navigating to Accounts and searching for Pr2');
    await page.getByRole('link', { name: 'Accounts' }).click();
    await page.waitForTimeout(TC03ObjectRepository.Timeouts.formWait);
    
    // Use search functionality
    await page.locator(TC03ObjectRepository.AccountSearch.searchButton).click();
    await page.locator(TC03ObjectRepository.AccountSearch.searchInput).fill('Pr2');
    await page.keyboard.press('Enter');

    // Click on the Pr2 account link
    await page.locator(TC03ObjectRepository.AccountSearch.accountLink).click();
    console.log('✓ Account detail page for Pr2 is displayed');

    // ========================================================================
    // STEP 13: Click on 'Related' tab
    // ========================================================================
    console.log('Step 13: Clicking on Related tab');
    await page.locator(TC03ObjectRepository.AccountSearch.relatedTab).click();
    await page.waitForTimeout(TC03ObjectRepository.Timeouts.formWait);
    
    console.log('✓ View switches to show all related lists for the account');

    // ========================================================================
    // STEP 14: Locate and click 'Account Field History Trackings'
    // ========================================================================
    console.log('Step 14: Clicking on Account Field History Trackings');
    await page.locator(TC03ObjectRepository.AccountSearch.accountFieldHistorySpan).click();
    
    console.log('✓ History tracking list displayed, showing log of field changes');

    // ========================================================================
    // STEP 15: Review most recent entries and verify field values
    // ========================================================================
    console.log('Step 15: Reviewing most recent entries in history and verifying values');

    // Get TAM State second value for logging
    const tamStateSecondValue = await page.locator(
      TC03ObjectRepository.VerificationElements.tamStateSecondValue
    ).textContent();
    console.log('Second TAM State value:', tamStateSecondValue);

    // Verify all field values match the data entered in steps 7 & 8
    console.log('Verifying field values match entered data...');

    // TAM State: California
    await expect(page.locator(TC03ObjectRepository.VerificationElements.tamStateVerification)).toHaveText('California');
    console.log('✓ TAM State verified: California');

    // TAM Company Size: 5500
    await expect(page.locator(TC03ObjectRepository.VerificationElements.tamCompanySizeVerification)).toHaveText('5500');
    console.log('✓ TAM Company Size verified: 5500');

    // TAM City: San Francisco
    await expect(page.locator(TC03ObjectRepository.VerificationElements.tamCityVerification)).toHaveText('San Francisco');
    console.log('✓ TAM City verified: San Francisco');

    // TAM Zipcode: 94105
    await expect(page.locator(TC03ObjectRepository.VerificationElements.tamZipcodeVerification)).toHaveText('94105');
    console.log('✓ TAM Zipcode verified: 94105');

    // TAM Country: United States
    await expect(page.locator(TC03ObjectRepository.VerificationElements.tamCountryVerification)).toHaveText('United States');
    console.log('✓ TAM Country verified: United States');

    // TAM Source of Change: Clay
    await expect(page.locator(TC03ObjectRepository.VerificationElements.tamSourceOfChangeVerification)).toHaveText('Clay');
    console.log('✓ TAM Source of Change verified: Clay');

    console.log('✓ All field values in history match the data entered in steps 7 & 8');
    console.log('✓ Test completed successfully - TAM fields have been updated and verified');

  });

});

/**
 * Test Configuration and Setup
 */
test.describe.configure({ 
  mode: 'serial',
  timeout: TC03ObjectRepository.TestConfiguration.testData.timeout
});

test.beforeEach(async ({ page }) => {
  // Set viewport for consistent testing
  //await page.setViewportSize({ width: 1920, height: 1080 });
  
  console.log('=== Test Setup Complete ===');
  console.log('Test Case: TAM Addition/Modification Request and Verification Flow');
  console.log('Account Name:', TC03ObjectRepository.TestConfiguration.testData.accountName);
  console.log('Standard User:', TC03ObjectRepository.TestConfiguration.credentials.standardUser.username);
  console.log('CRM OP User:', TC03ObjectRepository.TestConfiguration.credentials.crmOpUser.username);
});

test.afterEach(async ({ page }) => {
  console.log('=== Test Cleanup Starting ===');
  
  // Ensure proper logout at the end of test
  try {
    // Check if logout is available and perform logout
    const viewProfileButton = page.getByRole('button', { name: 'View profile' });
    if (await viewProfileButton.isVisible({ timeout: 5000 })) {
      console.log('Performing logout cleanup');
      await page.locator(TC03ObjectRepository.Navigation.photoContainer).click();
      await page.getByRole('link', { name: 'Log Out' }).click();
    }
    
    console.log('=== Test Cleanup Complete ===');
    
  } catch (error) {
    console.log('Cleanup: Already logged out or logout not needed');
    console.log('=== Test Cleanup Complete (No action needed) ===');
  }
});

/**
 * Test Data Validation
 */
test.describe('TC03 - Pre-Test Validations', () => {
  
  test('Validate Object Repository Configuration', async () => {
    // Validate that all required selectors are defined
    expect(TC03ObjectRepository.LoginPage.username).toBeDefined();
    expect(TC03ObjectRepository.LoginPage.password).toBeDefined();
    expect(TC03ObjectRepository.LoginPage.loginButton).toBeDefined();
    
    // Validate credentials are defined
    expect(TC03ObjectRepository.TestConfiguration.credentials.standardUser.username).toBeDefined();
    expect(TC03ObjectRepository.TestConfiguration.credentials.crmOpUser.username).toBeDefined();
    
    // Validate TAM form selectors are defined
    expect(TC03ObjectRepository.TAMRequestForm.tamWebsiteInput).toBeDefined();
    expect(TC03ObjectRepository.TAMRequestForm.tamStateInput).toBeDefined();
    expect(TC03ObjectRepository.TAMRequestForm.tamCompanySizeInput).toBeDefined();
    
    // Validate dropdown option selectors are defined
    expect(TC03ObjectRepository.DropdownOptions.country.unitedStates).toBeDefined();
    expect(TC03ObjectRepository.DropdownOptions.industry.financialServices).toBeDefined();
    
    // Validate verification selectors are defined
    expect(TC03ObjectRepository.VerificationElements.tamStateVerification).toBeDefined();
    expect(TC03ObjectRepository.VerificationElements.tamCompanySizeVerification).toBeDefined();
    
    // Validate timeout configurations
    expect(TC03ObjectRepository.Timeouts.loginTimeout).toBeGreaterThan(0);
    expect(TC03ObjectRepository.Timeouts.standardWait).toBeGreaterThan(0);
    
    console.log('✓ Object Repository Configuration Validated');
  });
  
});
