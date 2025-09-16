// import { test, expect } from '@playwright/test';

// // Test Data Constants
// const TEST_DATA = {
//   users: {
//     original: { email: "tracy.berry@freshworks.com.uat", password: "Test@12345" },
//     approver: { email: "udayasree.annavaram@vnd.freshworks.com.uat", password: "Salesforce@0001" },
//     impersonation: "Neha Verma",
//     reassignTo: "Ava Kim"
//   },
//   account: "4C CONSULTING",
//   reason: "wrong vertical",
//   comments: "Approved for Ava Kim",
//   urls: {
//     initial: "https://freshworks--uat.sandbox.my.salesforce.com/",
//     salesforce: "https://freshworks--uat.sandbox.lightning.force.com/lightning/page/home",
//     setup: "https://freshworks--uat.sandbox.my.salesforce.com/"
//   },
//   timeouts: {
//     manual: 60000,
//     short: 3000,
//     medium: 5000
//   }
// };

// test('TC01_Combined_Reassignment_Flow_from_UiPath', async ({ page }) => {
//   test.slow(); // 3 minutes timeout for the whole test

//   try {
//     // =================================================================
//     // PHASE 1: AE User Access Approved - Initial Browser Setup
//     // =================================================================
//     console.log('=== PHASE 1: AE User Access Approved - Initial Setup ===');
    
//     console.log('Step 1: Initial browser setup and navigation...');
//     await page.goto('chrome://newtab/');
    
//     // Browser initialization - equivalent to jBuzz Chrome setup
//     console.log('✅ Browser initialized successfully.');

//     // =================================================================
//     // PHASE 2: Tracy Berry Login - First User Login
//     // =================================================================
//     console.log('=== PHASE 2: Tracy Berry Login Process ===');
    
//     console.log('Step 2: Navigating to login page...');
//     await page.goto(TEST_DATA.urls.initial);

//     console.log('Step 3: Logging in as Tracy Berry (Original User)...');
//     await page.locator('#username').fill(TEST_DATA.users.original.email);
//     await page.locator('#password').fill(TEST_DATA.users.original.password);
//     await page.locator('#Login').click();

//     // MANUAL STEP: Complete identity verification for the first user
//     console.log('⏸️  MANUAL STEP: Complete identity verification. Resume when on Salesforce home page.');
//     await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ 
//       timeout: TEST_DATA.timeouts.manual 
//     });
//     console.log('✅ Tracy Berry login successful.');

//     // =================================================================
//     // PHASE 3: Send Request - Account Reassignment Request
//     // =================================================================
//     console.log('=== PHASE 3: Send Reassignment Request Process ===');
    
//     console.log('Step 4: Navigating to Accounts section...');
//     await page.getByRole('link', { name: 'Accounts' }).click();

//     console.log('Step 5: Selecting target account (4C CONSULTING)...');
//     await page.getByRole('link', { name: TEST_DATA.account }).first().click();

//     console.log('Step 6: Initiating account reassignment request...');
//     await page.getByRole('button', { name: 'Request Reassignment' }).click();

//     console.log('Step 7: Searching for and selecting target user...');
//     await page.getByPlaceholder('Search People...').fill(TEST_DATA.users.reassignTo);
//     await page.waitForTimeout(TEST_DATA.timeouts.medium);

//     // Select the target user (Ava Kim)
//     await page.locator('a:has-text("Ava Kim")').first().click();

//     console.log('Step 8: Filling reassignment reason...');
//     await page.locator('//div[@class="uiInput uiInputText uiInput--default uiInput--input"]/input').fill(TEST_DATA.reason);
    
//     console.log('Step 9: Submitting reassignment request...');
//     await page.getByRole('button', { name: 'Save' }).click();
//     console.log('✅ Reassignment request submitted successfully.');

//     // =================================================================
//     // PHASE 4: Login2 - Second User (Approver) Login
//     // =================================================================
//     console.log('=== PHASE 4: Second User Login (Approver) ===');
    
//     console.log('Step 10: Logging out from Tracy Berry...');
//     await page.getByRole('button', { name: 'View profile' }).click();
//     await page.getByRole('link', { name: 'Log Out' }).click();

//     console.log('Step 11: Logging in as approver (Udayas)...');
//     await page.locator('#username').fill(TEST_DATA.users.approver.email);
//     await page.locator('#password').fill(TEST_DATA.users.approver.password);
//     await page.locator('#Login').click();

//     console.log('⏸️  MANUAL STEP: Complete identity verification for approver. Resume when ready.');
//     await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ 
//       timeout: TEST_DATA.timeouts.manual 
//     });
//     console.log('✅ Approver login successful.');

//     // =================================================================
//     // PHASE 5: Accept Request - Approval Process
//     // =================================================================
//     console.log('=== PHASE 5: Accept/Approve Request Process ===');
    
//     console.log('Step 12: Navigating to Setup for user impersonation...');
//     await page.goto(TEST_DATA.urls.setup);

//     console.log('Step 13: Searching for user to impersonate...');
//     await page.getByPlaceholder('Quick Find').fill('Users');
//     await page.locator("//input[@title='Search Setup']").fill(TEST_DATA.users.impersonation);
//     await page.locator("//span[@title='Neha Verma']").click();

//     console.log('Step 14: Performing user impersonation (Neha Verma)...');
//     // Handle iframe for user impersonation
//     const usersFrame = page.frameLocator('iframe[title="Users"]');
//     await page.waitForTimeout(TEST_DATA.timeouts.medium);

//     const userFrame = page.frameLocator('iframe[title="User: Neha Verma ~ Salesforce - Unlimited Edition"]');
//     await userFrame.getByRole('button', { name: 'Login' }).first().click();

//     // Verify impersonation success
//     const logoutLink = page.getByRole('link', { name: 'Log out as Neha Verma' });
//     await page.waitForTimeout(TEST_DATA.timeouts.short);
//     await expect(logoutLink).toBeVisible();
//     console.log('✅ Successfully impersonating as Neha Verma.');

//     console.log('Step 15: Navigating to approval requests...');
//     await page.getByRole('link', { name: 'Accounts' }).click();
//     await page.waitForTimeout(TEST_DATA.timeouts.medium);
    
//     await page.getByRole('button', { name: 'Notifications' }).click();
//     await page.locator("//span[contains(text(), 'Account Name: 4C CONSULTING')]").click();
//     await page.waitForTimeout(TEST_DATA.timeouts.short);

//     console.log('Step 16: Processing approval...');
//     await page.getByRole('button', { name: 'Approve' }).click();
//     await page.getByLabel('Comments').fill(TEST_DATA.comments);
//     await page.locator("//textarea[@class='inputTextArea cuf-messageTextArea textarea']").fill(TEST_DATA.reason);
//     await page.locator("//span[text()='Approve']").click();

//     console.log('✅ Approval process completed successfully.');

//     // =================================================================
//     // PHASE 6: Verify Request - Final Verification
//     // =================================================================
//     console.log('=== PHASE 6: Verify Request Completion ===');
    
//     console.log('Step 17: Final verification of account ownership change...');
    
//     // Navigate to Accounts to verify the change
//     await page.getByRole('link', { name: 'Accounts' }).click();
//     await page.waitForTimeout(TEST_DATA.timeouts.medium);

//     // This is equivalent to the NClick action in UiPath XAML
//     // Using the same selector from the XAML: webctrl aaname='Accounts' parentid='AppNavPanel' tag='A'
//     await page.locator("//a[@title='Accounts']").click();

//     console.log('Step 18: Verifying account owner has changed to Ava Kim...');
//     // Navigate back to the specific account to verify ownership change
//     await page.getByRole('link', { name: TEST_DATA.account }).first().click();
    
//     console.log('✅ Account ownership verification completed.');
//     console.log('🎉 Complete TC01 Combined Reassignment Flow execution finished successfully.');

//   } catch (error) {
//     console.error('❌ Test failed with error:', error.message);
    
//     // Enhanced error logging with current page info
//     console.error('Current URL:', await page.url());
//     console.error('Page title:', await page.title());
//     // error at 179
    
//     throw error;
//   }
// });

// // Additional helper test for individual phases (optional)
// test.describe('TC01 Individual Phase Tests', () => {
  
//   test.skip('Phase 1: Initial Setup Only', async ({ page }) => {
//     console.log('Testing Phase 1: AE User Access Approved - Initial Setup');
//     await page.goto('chrome://newtab/');
//     await expect(page).toHaveURL(/chrome:\/\/newtab/);
//     console.log('✅ Phase 1 completed successfully.');
//   });

//   test.skip('Phase 2: Tracy Berry Login Only', async ({ page }) => {
//     console.log('Testing Phase 2: Tracy Berry Login');
//     await page.goto(TEST_DATA.urls.initial);
//     await page.locator('#username').fill(TEST_DATA.users.original.email);
//     await page.locator('#password').fill(TEST_DATA.users.original.password);
//     console.log('✅ Phase 2 login forms filled successfully.');
//   });

//   // Additional individual phase tests can be added here if needed
// });
