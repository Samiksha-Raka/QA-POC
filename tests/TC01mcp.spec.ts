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
//     setup: "https://freshworks--uat.sandbox.my.salesforce-setup.com/lightning/setup/SetupOneHome/home"
//   },
//   timeouts: {
//     manual: 60000,
//     short: 3000,
//     medium: 5000
//   }
// };

// test('TC01_Combined Reassignment Flow', async ({ page }) => {
//   test.slow(); // 3 minutes timeout for the whole test

//   try {
//     // --- PHASE 1: Original User Login & Reassignment Request ---
//     console.log('=== PHASE 1: Original User Login & Reassignment ===');
    
//     console.log('Step 1: Logging in as the original user...');
//     await page.goto(TEST_DATA.urls.initial);

//     // Login as original user
//     await page.locator('#username').fill(TEST_DATA.users.original.email);
//     await page.locator('#password').fill(TEST_DATA.users.original.password);
//     await page.locator('#Login').click();

//     // MANUAL STEP: Complete identity verification for the first user
//     console.log('⏸️  MANUAL STEP: Complete identity verification. Resume when on Salesforce home page.');
//     await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ 
//       timeout: TEST_DATA.timeouts.manual 
//     });
//     console.log('✅ Login successful for original user.');

//     console.log('Step 2: Navigating to Accounts and selecting target account...');
//     await page.getByRole('link', { name: 'Accounts' }).click();
//     await page.getByRole('link', { name: TEST_DATA.account }).first().click();

//     console.log('Step 3: Initiating reassignment request...');
//     await page.getByRole('button', { name: 'Request Reassignment' }).click();
//     await page.getByPlaceholder('Search People...').fill(TEST_DATA.users.reassignTo);
//     await page.waitForTimeout(TEST_DATA.timeouts.medium);

//     // Select the target user
//     await page.locator('a:has-text("Ava Kim")').first().click();
//     await page.locator('//div[@class="uiInput uiInputText uiInput--default uiInput--input"]/input').fill(TEST_DATA.reason);
//     await page.getByRole('button', { name: 'Save' }).click();

//     console.log('✅ Reassignment request submitted successfully.');

//     // --- PHASE 2: Logout and Login as Approver ---
//     console.log('=== PHASE 2: Approver Login ===');
    
//     console.log('Step 4: Logging out from original user...');
//     await page.getByRole('button', { name: 'View profile' }).click();
//     await page.getByRole('link', { name: 'Log Out' }).click();

//     console.log('Step 5: Logging in as approver user...');
//     await page.locator('#username').fill(TEST_DATA.users.approver.email);
//     await page.locator('#password').fill(TEST_DATA.users.approver.password);
//     await page.locator('#Login').click();

//     console.log('⏸️  MANUAL STEP: Complete identity verification for approver. Resume when ready.');
//     await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ 
//       timeout: TEST_DATA.timeouts.manual 
//     });
//     console.log('✅ Login successful for approver user.');

//     // --- PHASE 3: Admin User Impersonation ---
//     console.log('=== PHASE 3: Admin User Impersonation ===');
    
//     console.log('Step 6: Navigating to Setup for user impersonation...');
//     await page.goto(TEST_DATA.urls.setup);

//     console.log('Step 7: Searching for target user to impersonate...');
//     await page.getByPlaceholder('Quick Find').fill('Users');
//     await page.locator("//input[@title='Search Setup']").fill(TEST_DATA.users.impersonation);
//     await page.locator("//span[@title='Neha Verma']").click();

//     // Handle iframe for user impersonation
//     const usersFrame = page.frameLocator('iframe[title="Users"]');
//     await page.waitForTimeout(TEST_DATA.timeouts.medium);

//     console.log('Step 8: Performing user impersonation...');
//     const userFrame = page.frameLocator('iframe[title="User: Neha Verma ~ Salesforce - Unlimited Edition"]');
//     await userFrame.getByRole('button', { name: 'Login' }).first().click();

//     // Verify impersonation success
//     const logoutLink = page.getByRole('link', { name: 'Log out as Neha Verma' });
//     await page.waitForTimeout(TEST_DATA.timeouts.short);
//     await expect(logoutLink).toBeVisible();
//     console.log('✅ Successfully impersonating as Neha Verma.');

//     // --- PHASE 4: Approval Process ---
//     console.log('=== PHASE 4: Approval Process ===');
    
//     console.log('Step 9: Navigating to approval requests...');
//     await page.getByRole('link', { name: 'Accounts' }).click();
//     await page.waitForTimeout(TEST_DATA.timeouts.medium);
    
//     await page.getByRole('button', { name: 'Notifications' }).click();
//     await page.locator("//span[contains(text(), 'Account Name: 4C CONSULTING')]").click();
//     await page.waitForTimeout(TEST_DATA.timeouts.short);

//     console.log('Step 10: Processing approval...');
//     await page.getByRole('button', { name: 'Approve' }).click();
//     await page.getByLabel('Comments').fill(TEST_DATA.comments);
//     await page.locator("//textarea[@class='inputTextArea cuf-messageTextArea textarea']").fill(TEST_DATA.reason);
//     await page.locator("//span[text()='Approve']").click();

//     console.log('✅ Approval process completed successfully.');
//     console.log('🎉 Test execution finished. All phases completed.');

//   } catch (error) {
//     console.error('❌ Test failed with error:', error.message);
//     throw error;
//   }
// });