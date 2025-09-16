// import { test, expect } from '@playwright/test';
// import { ObjectRepository } from '../ObjectRepository';

// /**
//  * Test Case: TC0001 - Combined Reassignment Flow
//  * 
//  * This test verifies that an account reassignment request can be submitted by the original 
//  * account owner, reviewed by the approver, and confirmed by logging in as another user.
//  * 
//  * Test Steps:
//  * 1. Login as original user (tracy.berry@.com)
//  * 2. Navigate to Accounts and select '4C CONSULTING'
//  * 3. Submit reassignment request to 'Ava Kim' 
//  * 4. Logout and login as approver (udayas@.com)
//  * 5. Impersonate 'Neha Verma' user
//  * 6. Approve the reassignment request
//  */

// // Test Data Configuration
// const TEST_CONFIG = {
//   users: {
//     original: { 
//       email: "tracy.berry@freshworks.com.uat", 
//       password: "Test@12345" 
//     },
//     approver: { 
//       email: "udayasree.annavaram@vnd.freshworks.com.uat", 
//       password: "Salesforce@0001" 
//     },
//     impersonation: "Neha Verma",
//     reassignTo: "Ava Kim"
//   },
//   account: "4C CONSULTING",
//   reason: "wrong vertical",
//   approvalComment: "Approved for Ava Kim",
//   urls: {
//     salesforce: "https://freshworks--uat.sandbox.my.salesforce.com/",
//     setup: "https://freshworks--uat.sandbox.my.salesforce-setup.com/lightning/setup/SetupOneHome/home"
//   },
//   timeouts: {
//     manual: 60000,    // 60 seconds for manual MFA steps
//     short: 3000,      // 3 seconds for quick waits
//     medium: 5000,     // 5 seconds for medium waits
//     long: 10000       // 10 seconds for slow page loads
//   }
// };

// test.describe('TC0001 - Combined Reassignment Flow', () => {
//   test('Complete account reassignment workflow from request to approval', async ({ page }) => {
//     // Set test timeout to accommodate manual MFA steps
//     test.setTimeout(300000); // 5 minutes total timeout
    
//     try {
//       console.log('🚀 Starting TC0001 - Combined Reassignment Flow');

//       // ========================================================================
//       // PHASE 1: ORIGINAL USER LOGIN AND REASSIGNMENT REQUEST
//       // ========================================================================
//       console.log('📋 PHASE 1: Original User Login and Reassignment Request');

//       // Step 1: Navigate to Salesforce login page
//       console.log('Step 1: Navigating to Salesforce login page...');
//       await page.goto(TEST_CONFIG.urls.salesforce);
//       await expect(page.locator(ObjectRepository.LoginPage.usernameInput)).toBeVisible();
//       console.log('✅ Login page displayed successfully');

//       // Step 2: Login as original user with MFA
//       console.log('Step 2: Logging in as original user...');
//       await page.locator(ObjectRepository.LoginPage.usernameInput).fill(TEST_CONFIG.users.original.email);
//       await page.locator(ObjectRepository.LoginPage.passwordInput).fill(TEST_CONFIG.users.original.password);
//       await page.locator(ObjectRepository.LoginPage.loginButton).click();

//       // Wait for manual MFA completion
//       console.log('⏳ MANUAL STEP: Complete MFA/OTP verification. Test will resume when "View profile" button is visible...');
//       await expect(page.getByRole(
//         'button' as const, 
//         { name: ObjectRepository.Navigation.viewProfileButton.name }
//       )).toBeVisible({ timeout: TEST_CONFIG.timeouts.manual });
//       console.log('✅ Original user logged in successfully');

//       // Step 3: Navigate to Accounts and select target account
//       console.log('Step 3: Navigating to Accounts...');
//       await page.getByRole(
//         'link' as const,
//         { name: ObjectRepository.Navigation.accountsLink.name }
//       ).click();
      
//       await page.getByRole(
//         'link' as const,
//         { name: ObjectRepository.AccountPage.targetAccountLink.name }
//       ).first().click();
//       console.log('✅ Account detail page displayed');

//       // Step 4: Click Request Reassignment
//       console.log('Step 4: Opening reassignment form...');
//       await page.getByRole(
//         'button' as const,
//         { name: ObjectRepository.AccountPage.requestReassignmentButton.name }
//       ).click();
//       console.log('✅ Reassignment form opened');

//       // Step 5: Search and select target user
//       console.log('Step 5: Searching for and selecting target user...');
//       await page.getByPlaceholder(ObjectRepository.AccountPage.searchPeoplePlaceholder).fill(TEST_CONFIG.users.reassignTo);
//       await page.waitForTimeout(TEST_CONFIG.timeouts.medium);
      
//       // Select Ava Kim from search results
//       await page.locator(ObjectRepository.AccountPage.avaKimLinkText).first().click();
//       console.log('✅ Target user selected');

//       // Step 6: Enter reason and save
//       console.log('Step 6: Entering reason and saving request...');
//       await page.locator(ObjectRepository.AccountPage.reasonInputXPath).fill(TEST_CONFIG.reason);
//       await page.getByRole(
//         'button' as const,
//         { name: ObjectRepository.AccountPage.saveButton.name }
//       ).click();
//       console.log('✅ Reassignment request submitted successfully');

//       // ========================================================================
//       // PHASE 2: LOGOUT AND APPROVER LOGIN
//       // ========================================================================
//       console.log('📋 PHASE 2: Logout and Approver Login');

//       // Step 7: Logout original user
//       console.log('Step 7: Logging out original user...');
//       await page.getByRole(
//         'button' as const,
//         { name: ObjectRepository.Navigation.viewProfileButton.name }
//       ).click();
//       await page.getByRole(
//         'link' as const,
//         { name: ObjectRepository.Navigation.logoutLink.name }
//       ).click();
//       console.log('✅ Original user logged out');

//       // Step 8: Login as approver
//       console.log('Step 8: Logging in as approver...');
//       await page.locator(ObjectRepository.LoginPage.usernameInput).fill(TEST_CONFIG.users.approver.email);
//       await page.locator(ObjectRepository.LoginPage.passwordInput).fill(TEST_CONFIG.users.approver.password);
//       await page.locator(ObjectRepository.LoginPage.loginButton).click();

//       // Wait for manual MFA completion for approver
//       console.log('⏳ MANUAL STEP: Complete MFA/OTP verification for approver. Test will resume when "View profile" button is visible...');
//       await expect(page.getByRole(
//         'button' as const,
//         { name: ObjectRepository.Navigation.viewProfileButton.name }
//       )).toBeVisible({ timeout: TEST_CONFIG.timeouts.manual });
//       console.log('✅ Approver logged in successfully');

//       // ========================================================================
//       // PHASE 3: USER IMPERSONATION SETUP
//       // ========================================================================
//       console.log('📋 PHASE 3: User Impersonation Setup');

//       // Step 9: Navigate to Setup and search for Users
//       console.log('Step 9: Navigating to Setup for user management...');
//       await page.goto(TEST_CONFIG.urls.setup);
//       await page.getByPlaceholder(ObjectRepository.SetupPage.quickFindPlaceholder).fill('Users');
//       await page.waitForTimeout(TEST_CONFIG.timeouts.medium);
//       console.log('✅ User management page accessed');

//       // Step 10: Search for target user to impersonate
//       console.log('Step 10: Searching for user to impersonate...');
//       await page.locator(ObjectRepository.SetupPage.searchSetupInputXPath).fill(TEST_CONFIG.users.impersonation);
//       await page.locator(ObjectRepository.SetupPage.nehaVermaSpanXPath).click();
//       console.log('✅ Target user profile accessed');

//       // Step 11: Login as target user (impersonation)
//       console.log('Step 11: Performing user impersonation...');
//       await page.waitForTimeout(TEST_CONFIG.timeouts.medium);

//       // Handle Users iframe
//       const usersFrame = page.frameLocator(ObjectRepository.IFrames.usersFrame);
      
//       // Handle User Impersonation iframe
//       const userImpersonationFrame = page.frameLocator(ObjectRepository.IFrames.userImpersonationFrame);
//       await userImpersonationFrame.getByRole(
//         'button' as const,
//         { name: ObjectRepository.IFrames.loginButtonInFrame.name }
//       ).first().click();

//       // Verify impersonation success
//       await page.waitForTimeout(TEST_CONFIG.timeouts.short);
//       await expect(page.getByRole(
//         'link' as const,
//         { name: ObjectRepository.IFrames.logoutAsNehaVermaLink.name }
//       )).toBeVisible();
//       console.log('✅ User impersonation successful');

//       // ========================================================================
//       // PHASE 4: APPROVAL PROCESS
//       // ========================================================================
//       console.log('📋 PHASE 4: Approval Process');

//       // Step 12: Navigate to Accounts
//       console.log('Step 12: Navigating to account for approval...');
//       await page.getByRole(
//         'link' as const,
//         { name: ObjectRepository.Navigation.accountsLink.name }
//       ).click();
//       console.log('✅ Account page accessed');

//       // Step 13: Open notifications and select reassignment request
//       console.log('Step 13: Opening notifications and selecting reassignment request...');
//       await page.waitForTimeout(TEST_CONFIG.timeouts.medium);
//       await page.getByRole(
//         'button' as const,
//         { name: ObjectRepository.Navigation.notificationsButton.name }
//       ).click();
      
//       await page.locator(ObjectRepository.ApprovalPage.accountNotificationXPath).click();
//       await page.waitForTimeout(TEST_CONFIG.timeouts.short);
//       console.log('✅ Approval request opened');

//       // Step 14: Process approval with comments
//       console.log('Step 14: Processing approval...');
//       await page.getByRole(
//         'button' as const,
//         { name: ObjectRepository.ApprovalPage.approveButton.name }
//       ).click();
      
//       // Add approval comments
//       await page.getByLabel(ObjectRepository.ApprovalPage.commentsLabel).fill(TEST_CONFIG.approvalComment);
//       await page.locator(ObjectRepository.ApprovalPage.commentTextareaXPath).fill(TEST_CONFIG.reason);
      
//       // Final approval action
//       await page.locator(ObjectRepository.ApprovalPage.finalApproveSpanXPath).click();
//       console.log('✅ Approval process completed successfully');

//       // ========================================================================
//       // TEST COMPLETION
//       // ========================================================================
//       console.log('🎉 TC0001 completed successfully! All test phases executed.');
//       console.log('📊 Summary:');
//       console.log('   ✅ Original user submitted reassignment request');
//       console.log('   ✅ Approver logged in and performed user impersonation');
//       console.log('   ✅ Reassignment request approved successfully');
//       console.log('   ✅ Account "4C CONSULTING" reassigned to "Ava Kim"');

//     } catch (error) {
//       console.error('❌ TC0001 failed with error:', error.message);
//       console.error('🔍 Error details:', error);
      
//       // Take screenshot on failure for debugging
//       await page.screenshot({ 
//         path: `test-results/TC0001-failure-${Date.now()}.png`,
//         fullPage: true 
//       });
      
//       throw error;
//     }
//   });

//   // Helper test to validate object repository selectors
//   test('Validate Object Repository selectors', async ({ page }) => {
//     console.log('🔍 Validating Object Repository selectors...');
    
//     // Test CSS selectors format
//     expect(ObjectRepository.LoginPage.usernameInput).toBe('#username');
//     expect(ObjectRepository.LoginPage.passwordInput).toBe('#password');
//     expect(ObjectRepository.LoginPage.loginButton).toBe('#Login');
    
//     // Verify XPath patterns
//     expect(ObjectRepository.XPaths.reasonInput).toContain('//div');
//     expect(ObjectRepository.XPaths.searchSetup).toContain('//input');
//     expect(ObjectRepository.XPaths.nehaVermaSpan).toContain('//span');
    
//     console.log('✅ Object Repository validation completed');
//   });
// });
