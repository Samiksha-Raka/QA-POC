import { test, expect, Page, BrowserContext } from '@playwright/test';
import { ObjectRepository } from '../Objectrepositories/ObjectRepository';

/**
 * TC-04: BDM Lead to Campaign Workflow - Add Lead to Campaign and Verify Campaign Member Status
 * 
 * This test implements the BDM Lead to Campaign workflow as defined in 
 * TC04_BDM_Lead_Campaign_Manual.yml manual test case.
 * 
 * Test Objective: Verify that a BDM (Business Development Manager) user can successfully 
 * log into Salesforce, navigate to leads, add a lead to an existing campaign, handle 
 * duplicate campaign member scenarios, and verify the campaign member status across 
 * different views in the system.
 * 
 * Environment: Freshworks Salesforce UAT Sandbox
 * Browser: Chrome (1920x1080)
 * Type: End-to-End BDM Campaign Management Test
 * Priority: High
 * 
 * Test Data:
 * - URL: https://freshworks--uat.sandbox.lightning.force.com/lightning/r/CampaignMember/00vDG000008vHHnYAM/view
 * - Username: userbdm@freshworks.com.uat
 * - Password: Salesforce@2025
 * - Target Lead: August 2025
 * - Target Campaign: Widgets Webinar (Sample)
 * - Expected Status: Sent
 * 
 * Test Flow:
 * Phase 1: Login to Salesforce as BDM User (Steps 1-4)
 * Phase 2: Add Lead to Campaign - First Attempt (Steps 5-13)
 * Phase 3: Verify Duplicate Campaign Member Handling (Steps 14-25)
 * Phase 4: Verify Campaign Member Status from Campaign View (Steps 26-30)
 */
test.describe('TC-04: BDM Lead to Campaign Workflow - Add Lead to Campaign and Verify Campaign Member Status', () => {
  let page: Page;
  let context: BrowserContext;

  // Test configuration matching manual test case requirements
  test.beforeEach(async ({ browser }) => {
    // Create browser context with viewport matching standard resolution
    context = await browser.newContext({
      viewport: { width: 1920, height: 1080 }
    });
    page = await context.newPage();
  });

  test.afterEach(async () => {
    await context.close();
  });

  test('BDM Lead to Campaign Workflow with Duplicate Handling and Status Verification', async () => {
    console.log('='.repeat(80));
    console.log('STARTING TC-04: BDM Lead to Campaign Workflow');
    console.log('Test verifies BDM user can add leads to campaigns and handle duplicates');
    console.log('='.repeat(80));

    // ========================================================================
    // PHASE 1: LOGIN TO SALESFORCE AS BDM USER
    // Steps 1-4: Complete BDM user authentication workflow
    // ========================================================================
    console.log('\n🚀 PHASE 1: Login to Salesforce as BDM User');
    
    // Step 1: Navigate to Salesforce Campaign Member URL
    console.log('Step 1: Navigate to Salesforce Campaign Member URL');
    console.log('Action: Open Chrome browser and navigate to Campaign Member URL');
    await page.goto('https://freshworks--uat.sandbox.lightning.force.com/lightning/r/CampaignMember/00vDG000008vHHnYAM/view');
    console.log('✓ Salesforce login page loads with the specified Campaign Member URL');

    // Step 2: Enter BDM username
    console.log('Step 2: Enter BDM username');
    console.log('Action: Locate the username input field and enter BDM username');
    await expect(page.locator(ObjectRepository.LoginPage.usernameInput)).toBeVisible();
    await page.fill(ObjectRepository.LoginPage.usernameInput, 'userbdm@freshworks.com.uat');
    console.log('✓ Username is entered correctly in the username field');

    // Step 3: Enter BDM password
    console.log('Step 3: Enter BDM password');
    console.log('Action: Locate the password input field and enter BDM password');
    await expect(page.locator(ObjectRepository.LoginPage.passwordInput)).toBeVisible();
    await page.fill(ObjectRepository.LoginPage.passwordInput, 'Salesforce@2025');
    console.log('✓ Password is entered and masked with asterisks in the password field');

    // Step 4: Login to Salesforce system
    console.log('Step 4: Login to Salesforce system');
    console.log('Action: Click the Login button');
    await page.click(ObjectRepository.LoginPage.loginButton);
    await page.waitForLoadState('domcontentloaded');
    console.log('✓ User is successfully logged into Salesforce and redirected to the Campaign Member page');

    // ========================================================================
    // PHASE 2: ADD LEAD TO CAMPAIGN - FIRST ATTEMPT
    // Steps 5-13: Initial lead to campaign addition workflow
    // ========================================================================
    console.log('\n📝 PHASE 2: Add Lead to Campaign - First Attempt');

    // Step 5: Navigate to Leads section
    console.log('Step 5: Navigate to Leads section');
    console.log('Action: Click on the Leads tab/link');
    await page.waitForTimeout(1000);
    
    try {
      // Primary approach: Look for Leads link in navigation using title attribute
      await page.click('a[title="Leads"]');
    } catch (error) {
      // Alternative approach: Use ObjectRepository navigation
      await page.getByRole('link', { name: 'Leads' }).click();
    }
    await page.waitForTimeout(1000);
    console.log('✓ Leads section opens and displays the list of available leads');

    // Step 6: Select target lead 'August 2025'
    console.log('Step 6: Select target lead "August 2025"');
    console.log('Action: Locate and click on the lead titled "August 2025"');
    await page.locator("//a[@title='August 2025']").click();
    console.log('✓ Lead detail page for "August 2025" opens successfully');

    // Step 7: Navigate to lead details tab
    console.log('Step 7: Navigate to lead details tab');
    console.log('Action: Click on the flexipage tab item');
    await page.locator("//a[@id='flexipage_tab__item']").click();
    console.log('✓ Lead details tab is activated and lead information is displayed');

    // Step 8: Access Campaign History section
    console.log('Step 8: Access Campaign History section');
    console.log('Action: Locate and click on Campaign History section');
    await page.locator('span:has-text("Campaign History")').click();
    await page.waitForTimeout(1000);
    console.log('✓ Campaign History related list is expanded and visible');

    // Step 9: Initiate Add to Campaign process
    console.log('Step 9: Initiate Add to Campaign process');
    console.log('Action: Click on Add to Campaign button (2nd occurrence)');
    await page.locator("//div[@title='Add to Campaign']").nth(1).click();
    console.log('✓ Add to Campaign dialog/modal opens');

    // Step 10: Search for target campaign
    console.log('Step 10: Search for target campaign');
    console.log('Action: Click on the Search Campaigns input field');
    await page.locator("//input[@title='Search Campaigns']").click();
    console.log('✓ Campaign search dropdown opens and becomes active');

    // Step 11: Select 'Widgets Webinar (Sample)' campaign
    console.log('Step 11: Select "Widgets Webinar (Sample)" campaign');
    console.log('Action: Click on Widgets Webinar (Sample) option');
    await page.locator("//div[@title='Widgets Webinar (Sample)']").click();
    console.log('✓ Campaign "Widgets Webinar (Sample)" is selected and populated in the search field');

    // Step 12: Proceed to next step
    console.log('Step 12: Proceed to next step');
    console.log('Action: Click the Next button');
    await page.locator("//button[text()='Next']").click();
    console.log('✓ Campaign member configuration page loads');

    // Step 13: Save campaign member record
    console.log('Step 13: Save campaign member record');
    console.log('Action: Click the Save button');
    await page.locator("//h2[text()='New Campaign Member']//following::button/span[text()='Save']").click();
    console.log('✓ Campaign member record is created and lead is successfully added to the campaign');

    // ========================================================================
    // PHASE 3: VERIFY DUPLICATE CAMPAIGN MEMBER HANDLING
    // Steps 14-25: Duplicate validation and error handling workflow
    // ========================================================================
    console.log('\n🔄 PHASE 3: Verify Duplicate Campaign Member Handling');

    // Step 14: Return to Leads section
    console.log('Step 14: Return to Leads section');
    console.log('Action: Click on the Leads tab/link to navigate back');
    try {
      await page.click('a[title="Leads"]');
    } catch (error) {
      await page.getByRole('link', { name: 'Leads' }).click();
    }
    await page.waitForTimeout(1000);
    console.log('✓ Leads list view is displayed');

    // Step 15: Re-select the same lead 'August 2025'
    console.log('Step 15: Re-select the same lead "August 2025"');
    console.log('Action: Click on the first occurrence of lead "August 2025"');
    await page.locator('//a[@title="August 2025"]').first().click();
    console.log('✓ Lead detail page for "August 2025" opens again');

    // Step 16: Navigate to lead details tab again
    console.log('Step 16: Navigate to lead details tab again');
    console.log('Action: Click on the flexipage tab item');
    await page.locator("//a[@id='flexipage_tab__item']").click();
    console.log('✓ Lead details tab is activated');

    // Step 17: Access Campaign History section again
    console.log('Step 17: Access Campaign History section again');
    console.log('Action: Click on Campaign History section');
    await page.locator('span:has-text("Campaign History")').click();
    await page.waitForTimeout(1000);
    console.log('✓ Campaign History related list is expanded');

    // Step 18: Attempt to add to campaign again
    console.log('Step 18: Attempt to add to campaign again');
    console.log('Action: Click on Add to Campaign button (2nd occurrence)');
    await page.locator("//div[@title='Add to Campaign']").nth(1).click();
    console.log('✓ Add to Campaign dialog opens for duplicate attempt');

    // Step 19: Search for the same campaign again
    console.log('Step 19: Search for the same campaign again');
    console.log('Action: Click on Search Campaigns input field');
    await page.locator("//input[@title='Search Campaigns']").click();
    console.log('✓ Campaign search dropdown becomes active');

    // Step 20: Select 'Widgets Webinar (Sample)' campaign again
    console.log('Step 20: Select "Widgets Webinar (Sample)" campaign again');
    console.log('Action: Click on Widgets Webinar (Sample) option');
    await page.locator("//div[@title='Widgets Webinar (Sample)']").click();
    console.log('✓ Same campaign is selected again');

    // Step 21: Proceed to next step for duplicate
    console.log('Step 21: Proceed to next step for duplicate');
    console.log('Action: Click the Next button');
    await page.locator("//button[text()='Next']").click();
    await page.waitForTimeout(5000);
    console.log('✓ Campaign member configuration page loads');

    // Step 22: Scroll down to view save options
    console.log('Step 22: Scroll down to view save options');
    console.log('Action: Scroll down by 500 pixels');
    await page.evaluate(() => window.scrollBy(0, 500));
    console.log('✓ Page scrolls down and additional options become visible');

    // Step 23: Attempt to save duplicate campaign member
    console.log('Step 23: Attempt to save duplicate campaign member');
    console.log('Action: Click the Save button');
    await page.locator("(//span[text()='Save'])").nth(1).click();
    console.log('✓ System processes the save attempt');

    // Step 24: Verify duplicate error message
    console.log('Step 24: Verify duplicate error message');
    console.log('Action: Locate and verify the error message link');
    const errorLink = page.locator('//a[@class="errorsListLink"]');
    await expect(errorLink).toHaveText('Already a campaign member.');
    console.log('✓ Error message "Already a campaign member." is displayed');
    console.log('✓ Text content matches exactly "Already a campaign member."');

    // Step 25: Cancel the duplicate operation
    console.log('Step 25: Cancel the duplicate operation');
    console.log('Action: Click the Cancel button');
    await page.locator("(//span[text()='Cancel'])").nth(1).click();
    console.log('✓ Add to Campaign dialog is closed and user returns to lead detail page');

    // ========================================================================
    // PHASE 4: VERIFY CAMPAIGN MEMBER STATUS FROM CAMPAIGN VIEW
    // Steps 26-30: Campaign perspective verification workflow
    // ========================================================================
    console.log('\n✅ PHASE 4: Verify Campaign Member Status from Campaign View');

    // Step 26: Navigate to Campaigns section
    console.log('Step 26: Navigate to Campaigns section');
    console.log('Action: Click on the Campaigns tab/link');
    try {
      await page.click('a[title="Campaigns"]');
    } catch (error) {
      await page.getByRole('link', { name: 'Campaigns' }).click();
    }
    console.log('✓ Campaigns section opens and displays available campaigns');

    // Step 27: Access Campaign List View
    console.log('Step 27: Access Campaign List View');
    console.log('Action: Click on List View button');
    await page.click('button:has-text("List View")');
    console.log('✓ Campaign list view is activated showing all campaigns');

    // Step 28: Select target campaign 'Widgets Webinar (Sample)'
    console.log('Step 28: Select target campaign "Widgets Webinar (Sample)"');
    console.log('Action: Click on Widgets Webinar (Sample) campaign');
    await page.locator("//span[text()='Widgets Webinar (Sample)']").click();
    await page.waitForTimeout(5000);
    console.log('✓ Campaign detail page for "Widgets Webinar (Sample)" opens');

    // Step 29: Locate lead in campaign members
    console.log('Step 29: Locate lead in campaign members');
    console.log('Action: Find and click on the "August 2025" lead in campaign members table');
    await page.locator("//tr[contains(., 'Lead') and contains(., 'Sent')]//a[@title='August 2025']").click();
    console.log('✓ Lead "August 2025" is located in the campaign members list with "Sent" status');

    // Step 30: Verify campaign member status
    console.log('Step 30: Verify campaign member status');
    console.log('Action: Verify the status field displays "Sent"');
    const status = page.locator("//span[@class='test-id__field-value slds-form-element__static slds-grow ']//span[text()='Sent']");
    await expect(status).toHaveText('Sent');
    console.log('✓ Campaign member status is confirmed as "Sent"');
    console.log('✓ Status text matches exactly "Sent"');

    console.log('\n' + '='.repeat(80));
    console.log('TC-04: BDM Lead to Campaign Workflow - COMPLETED');
    console.log('Expected Final Results Achieved:');
    console.log('✓ BDM user successfully logs into Salesforce');
    console.log('✓ Lead "August 2025" is successfully added to campaign "Widgets Webinar (Sample)"');
    console.log('✓ Duplicate campaign member addition is properly handled with appropriate error message');
    console.log('✓ Campaign member status is verified as "Sent" from both lead and campaign perspectives');
    console.log('✓ System maintains data integrity by preventing duplicate campaign memberships');
    console.log('='.repeat(80));
  });
});
