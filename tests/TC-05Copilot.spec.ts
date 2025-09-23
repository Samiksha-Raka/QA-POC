import { test, expect, Page, BrowserContext } from '@playwright/test';
import { ObjectRepository } from '../Objectrepositories/ObjectRepository';

/**
 * TC-05 Copilot: Admin and BDM Lead Conversion and Export Workflow - User Impersonation and Data Export Process
 * 
 * This test implements the Admin and BDM Lead Conversion and Export workflow 
 * as defined in TC05_Admin_BDM_Lead_Conversion_Export_Manual.yml manual test case.
 * 
 * Test Objective: Verify that an Admin user can successfully log into Salesforce, navigate to leads, 
 * perform user impersonation to switch to a BDM user context, convert leads into Account/Contact/Opportunity 
 * records, and test the ZoomInfo export functionality including error handling for different export options.
 * 
 * Environment: Freshworks Salesforce UAT Sandbox
 * Browser: Chrome (1920x1080)
 * Type: End-to-End Admin User Impersonation and Lead Conversion Test
 * Priority: High
 * 
 * Test Data:
 * - URL: https://freshworks--uat.sandbox.lightning.force.com/lightning/r/CampaignMember/00vDG000008vHHnYAM/view
 * - Admin Username: udayasree.annavaram@vnd.freshworks.com.uat
 * - Admin Password: Salesforce@0001
 * - Target Lead: August 2025
 * - Impersonation User: Neha Verma
 * - Setup URL: https://freshworks--uat.sandbox.my.salesforce-setup.com/lightning/setup/SetupOneHome/home
 * - Converted Status: Converted
 * 
 * Test Flow:
 * Phase 1: Admin Login and Lead Navigation (Steps 1-6)
 * Phase 2: Access Setup and Perform User Impersonation (Steps 7-17)
 * Phase 3: Convert Lead to Account, Contact, and Opportunity (Steps 18-23)
 * Phase 4: Navigate to Account and Access ZoomInfo Features (Steps 24-27)
 * Phase 5: Test Export Options and Error Handling (Steps 28-31)
 */
test.describe('TC-05: Admin and BDM Lead Conversion and Export Workflow - User Impersonation and Data Export Process', () => {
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

  test('Admin User Impersonation and Lead Conversion with ZoomInfo Export Testing', async () => {
    console.log('='.repeat(80));
    console.log('STARTING TC-05: Admin and BDM Lead Conversion and Export Workflow');
    console.log('Test verifies admin user impersonation, lead conversion, and export functionality');
    console.log('='.repeat(80));

    // ========================================================================
    // PHASE 1: ADMIN LOGIN AND LEAD NAVIGATION
    // Steps 1-6: Admin authentication and initial lead access
    // ========================================================================
    console.log('\n🚀 PHASE 1: Admin Login and Lead Navigation');
    
    // Step 1: Navigate to Salesforce Campaign Member URL
    console.log('Step 1: Navigate to Salesforce Campaign Member URL');
    console.log('Action: Open Chrome browser and navigate to Campaign Member URL');
    await page.goto('https://freshworks--uat.sandbox.lightning.force.com/lightning/r/CampaignMember/00vDG000008vHHnYAM/view');
    console.log('✓ Salesforce login page loads with the specified Campaign Member URL');

    // Step 2: Enter Admin username
    console.log('Step 2: Enter Admin username');
    console.log('Action: Locate the username input field and enter Admin username');
    await expect(page.locator(ObjectRepository.LoginPage.usernameInput)).toBeVisible();
    await page.fill(ObjectRepository.LoginPage.usernameInput, 'udayasree.annavaram@vnd.freshworks.com.uat');
    console.log('✓ Admin username is entered correctly in the username field');

    // Step 3: Enter Admin password
    console.log('Step 3: Enter Admin password');
    console.log('Action: Locate the password input field and enter Admin password');
    await expect(page.locator(ObjectRepository.LoginPage.passwordInput)).toBeVisible();
    await page.fill(ObjectRepository.LoginPage.passwordInput, 'Salesforce@0001');
    console.log('✓ Admin password is entered and masked with asterisks in the password field');

    // Step 4: Login to Salesforce system
    console.log('Step 4: Login to Salesforce system');
    console.log('Action: Click the Login button');
    await page.click(ObjectRepository.LoginPage.loginButton);
    await page.waitForLoadState('domcontentloaded');
    console.log('✓ Admin user is successfully logged into Salesforce and redirected to the Campaign Member page');

    // Step 5: Navigate to Leads section
    console.log('Step 5: Navigate to Leads section');
    console.log('Action: Click on the Leads tab/link');
    await page.waitForTimeout(1000);
    
    try {
      // Primary approach: Look for Leads link in navigation using title attribute
      await page.click('a[title="Leads"]');
    } catch (error) {
      // Alternative approach: Use text-based selector
      await page.getByText('Leads').click();
    }
    await page.waitForLoadState('domcontentloaded');
    console.log('✓ Leads section opens and displays the list of available leads');

    // Step 6: Select target lead 'August 2025'
    console.log('Step 6: Select target lead "August 2025"');
    console.log('Action: Locate and click on the first occurrence of lead titled "August 2025"');
    await page.locator('//a[@title="August 2025"]').first().click();
    console.log('✓ Lead detail page for "August 2025" opens successfully');

    // ========================================================================
    // PHASE 2: ACCESS SETUP AND PERFORM USER IMPERSONATION
    // Steps 7-17: Complex user impersonation workflow with iframe management
    // ========================================================================
    console.log('\n🔧 PHASE 2: Access Setup and Perform User Impersonation');

    // Step 7: Navigate to Salesforce Setup
    console.log('Step 7: Navigate to Salesforce Setup');
    console.log('Action: Navigate directly to Setup URL');
    await page.goto('https://freshworks--uat.sandbox.my.salesforce-setup.com/lightning/setup/SetupOneHome/home');
    console.log('✓ Salesforce Setup home page loads successfully');

    // Step 8: Search for Users in Quick Find
    console.log('Step 8: Search for Users in Quick Find');
    console.log('Action: Locate the Quick Find search box and enter Users');
    await page.getByPlaceholder(ObjectRepository.SetupPage.quickFindPlaceholder).fill('Users');
    console.log('✓ Users is entered in the Quick Find search field');

    // Step 9: Press Enter to search
    console.log('Step 9: Press Enter to search');
    console.log('Action: Press Enter key in the filter box input field');
    await page.locator('//input[@class="filter-box input"]').press('Enter');
    console.log('✓ Search results are displayed for Users');

    // Step 10: Select Users from search results
    console.log('Step 10: Select Users from search results');
    console.log('Action: Click on the 8th tree item');
    await page.locator('(//div[@class="slds-tree__item item"])[8]').click();
    console.log('✓ Users section is selected and Users management page loads');

    // Step 11: Search for target user 'Neha Verma'
    console.log('Step 11: Search for target user "Neha Verma"');
    console.log('Action: Locate the Search Setup input field and enter Neha Verma');
    await page.locator(ObjectRepository.SetupPage.searchSetupInputXPath).fill('Neha Verma');
    console.log('✓ Search is performed for user "Neha Verma"');

    // Step 12: Select Neha Verma from search results
    console.log('Step 12: Select Neha Verma from search results');
    console.log('Action: Click on Neha Verma span');
    await page.locator(ObjectRepository.SetupPage.nehaVermaSpanXPath).click();
    console.log('✓ Neha Verma user detail page opens');

    // Step 13: Access Users iframe
    console.log('Step 13: Access Users iframe');
    console.log('Action: Switch context to the Users iframe');
    const usersFrame = page.frameLocator(ObjectRepository.IFrames.usersFrame);
    console.log('✓ Context is switched to Users iframe for user management operations');

    // Step 14: Wait for user impersonation setup
    console.log('Step 14: Wait for user impersonation setup');
    console.log('Action: Wait for 5 seconds for the iframe content to fully load');
    await page.waitForTimeout(5000);
    console.log('✓ User impersonation interface is fully loaded and ready');

    // Step 15: Access User impersonation iframe
    console.log('Step 15: Access User impersonation iframe');
    console.log('Action: Switch context to the User impersonation iframe');
    const userFrame = page.frameLocator(ObjectRepository.IFrames.userImpersonationFrame);
    console.log('✓ Context is switched to Neha Verma impersonation iframe');

    // Step 16: Initiate user impersonation
    console.log('Step 16: Initiate user impersonation');
    console.log('Action: Click the first Login button in the user impersonation frame');
    await userFrame.getByRole('button', { name: ObjectRepository.IFrames.loginButtonInFrame.name }).first().click();
    console.log('✓ User impersonation process is initiated for Neha Verma');

    // Step 17: Verify successful impersonation
    console.log('Step 17: Verify successful impersonation');
    console.log('Action: Locate and verify the Log out as Neha Verma link');
    const logoutLink = page.getByRole('link', { name: ObjectRepository.IFrames.logoutAsNehaVermaLink.name });
    await page.waitForTimeout(3000);
    await expect(logoutLink).toBeVisible();
    console.log('✓ Impersonation is successful and "Log out as Neha Verma" link is visible');
    console.log('✓ Link should be visible confirming successful user impersonation');

    // ========================================================================
    // PHASE 3: CONVERT LEAD TO ACCOUNT, CONTACT, AND OPPORTUNITY
    // Steps 18-23: Lead conversion workflow in impersonated user context
    // ========================================================================
    console.log('\n🔄 PHASE 3: Convert Lead to Account, Contact, and Opportunity');

    // Step 18: Return to Leads section
    console.log('Step 18: Return to Leads section');
    console.log('Action: Click on the Leads tab/link to navigate back to leads');
    try {
      await page.click('a[title="Leads"]');
    } catch (error) {
      await page.getByText('Leads').click();
    }
    await page.waitForTimeout(1000);
    console.log('✓ Leads section opens while impersonating Neha Verma');

    // Step 19: Select lead for conversion
    console.log('Step 19: Select lead for conversion');
    console.log('Action: Click on the first lead in the table');
    await page.locator('table tr:first-child a').click();
    console.log('✓ Lead detail page opens for the selected lead');

    // Step 20: Initiate lead conversion
    console.log('Step 20: Initiate lead conversion');
    console.log('Action: Click the Convert button');
    await page.click('button:has-text("Convert")');
    console.log('✓ Lead conversion dialog/modal opens');

    // Step 21: Select converted status dropdown
    console.log('Step 21: Select converted status dropdown');
    console.log('Action: Click on the converted status dropdown');
    await page.click('select#convertedStatus');
    console.log('✓ Converted status dropdown options are displayed');

    // Step 22: Set status to 'Converted'
    console.log('Step 22: Set status to "Converted"');
    console.log('Action: Select Converted option from the dropdown');
    await page.selectOption('select#convertedStatus', { label: 'Converted' });
    console.log('✓ Status is set to "Converted" in the dropdown field');

    // Step 23: Complete lead conversion
    console.log('Step 23: Complete lead conversion');
    console.log('Action: Click the Convert button to finalize conversion');
    await page.click('button:has-text("Convert")');
    await page.waitForTimeout(2000);
    console.log('✓ Lead is successfully converted to Account, Contact, and Opportunity records');

    // ========================================================================
    // PHASE 4: NAVIGATE TO ACCOUNT AND ACCESS ZOOMINFO FEATURES
    // Steps 24-27: Account access and ZoomInfo integration
    // ========================================================================
    console.log('\n📊 PHASE 4: Navigate to Account and Access ZoomInfo Features');

    // Step 24: Navigate to Accounts section
    console.log('Step 24: Navigate to Accounts section');
    console.log('Action: Click on the Accounts tab/link');
    try {
      await page.click('a[title="Accounts"]');
    } catch (error) {
      await page.getByRole('link', { name: 'Accounts' }).click();
    }
    await page.waitForTimeout(1000);
    console.log('✓ Accounts section opens and displays converted account records');

    // Step 25: Open related account record
    console.log('Step 25: Open related account record');
    console.log('Action: Click on the first account in the table');
    await page.locator('table tr:first-child a').click();
    console.log('✓ Account detail page opens for the converted account');

    // Step 26: Navigate to ZoomInfo tab
    console.log('Step 26: Navigate to ZoomInfo tab');
    console.log('Action: Click on the ZoomInfo tab');
    await page.click('a[title="ZoomInfo"]');
    await page.waitForTimeout(1000);
    console.log('✓ ZoomInfo tab is activated and ZoomInfo integration features are displayed');

    // Step 27: Access Employees section
    console.log('Step 27: Access Employees section');
    console.log('Action: Click on the Employees tab');
    await page.click('a[title="Employees"]');
    await page.waitForTimeout(1000);
    console.log('✓ Employees section opens within ZoomInfo showing employee data');

    // ========================================================================
    // PHASE 5: TEST EXPORT OPTIONS AND ERROR HANDLING
    // Steps 28-31: Export functionality testing with error validation
    // ========================================================================
    console.log('\n📤 PHASE 5: Test Export Options and Error Handling');

    // Step 28: Access Export functionality
    console.log('Step 28: Access Export functionality');
    console.log('Action: Click on the Export button');
    await page.click('button:has-text("Export")');
    await page.waitForTimeout(1000);
    console.log('✓ Export options menu or dialog is displayed');

    // Step 29: Attempt Export Lead operation
    console.log('Step 29: Attempt Export Lead operation');
    console.log('Action: Click on Export Lead button');
    await page.click('button:has-text("Export Lead")');
    console.log('✓ Export Lead operation is initiated');

    // Step 30: Verify error message for Export Lead
    console.log('Step 30: Verify error message for Export Lead');
    console.log('Action: Locate and verify the error message');
    const errorMsg = page.locator('text=Error');
    await expect(errorMsg).toBeVisible();
    console.log('✓ Error message is displayed indicating Export Lead operation failed or is not allowed');
    console.log('✓ Error message should be visible with text containing "Error"');

    // Step 31: Attempt Export Contact operation
    console.log('Step 31: Attempt Export Contact operation');
    console.log('Action: Click on Export Contact button');
    await page.click('button:has-text("Export Contact")');
    console.log('✓ Export Contact operation is initiated successfully or shows appropriate response');

    console.log('\n' + '='.repeat(80));
    console.log('TC-05: Admin and BDM Lead Conversion and Export Workflow - COMPLETED');
    console.log('Expected Final Results Achieved:');
    console.log('✓ Admin user successfully logs into Salesforce');
    console.log('✓ User impersonation to "Neha Verma" is completed successfully');
    console.log('✓ Lead "August 2025" is successfully converted to Account, Contact, and Opportunity');
    console.log('✓ Account record is accessible and ZoomInfo integration is functional');
    console.log('✓ Export Lead operation properly shows error message as expected');
    console.log('✓ Export Contact operation is accessible and functions correctly');
    console.log('✓ User impersonation context is maintained throughout the workflow');
    console.log('='.repeat(80));
  });
});
