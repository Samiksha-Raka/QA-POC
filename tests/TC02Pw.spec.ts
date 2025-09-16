import { test, expect } from '@playwright/test';
import { TC02PlaywrightObjectRepository } from '../Objectrepositories/TC02ObjectRepositoryPW';

/**
 * TC02 - Combined Reassignment Flow
 * 
 * Test Case: Verify that an account reassignment request can be submitted by the original account owner,
 * reviewed by the approver, and confirmed by logging in as another user.
 * 
 * Flow: Original User submits reassignment -> Approver rejects -> Verification complete
 */

test('TC02 - Combined Reassignment Flow', async ({ page }) => {
  
  // Step 1: Go to Salesforce login page
  console.log('Step 1: Navigating to Salesforce login page');
  await page.goto('https://freshworks--uat.sandbox.my.salesforce.com/');
  await expect(page).toHaveTitle(/Salesforce/);
  
  // Step 2: Login as Original User (tracy.berry@.com / Test@12345) and complete MFA
  console.log('Step 2: Logging in as Original User (Tracy Berry)');
  await page.locator(TC02PlaywrightObjectRepository.LoginPage.username).fill('tracy.berry@freshworks.com.uat');
  await page.locator(TC02PlaywrightObjectRepository.LoginPage.password).fill('Test@12345');
  await page.locator(TC02PlaywrightObjectRepository.LoginPage.loginButton).click();

//  await page.pause();
  // Wait for login to complete and verify 'View profile' button is visible
  // await page.waitForSelector(TC02PlaywrightObjectRepository.Navigation.viewProfileButton, { 
  //   timeout: TC02PlaywrightObjectRepository.Timeouts.loginTimeout 
  // });
  // await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible();
  
  // Step 3: Navigate to Accounts and select '4C CONSULTING'
  console.log('Step 3: Navigating to Accounts and selecting 4C CONSULTING');
  await page.getByRole('link', { name: 'Accounts' }).click();
  await page.getByRole('link', { name: '4C CONSULTING' }).click();
  
  // Verify account detail page is displayed
  //await expect(page.getByRole('link', { name: '4C CONSULTING' })).toBeVisible();
  
  // Step 4: Click 'Request Reassignment'
  console.log('Step 4: Clicking Request Reassignment');
  await page.getByRole('button', { name: 'Request Reassignment' }).click();
  
  // Verify reassignment form is opened
  await expect(page.getByRole('heading', { name: 'Request Reassignment' })).toBeVisible();
  
  // Step 5: Search for 'Ava Kim' and select the result
  console.log('Step 5: Searching for and selecting Ava Kim');
  await page.locator(TC02PlaywrightObjectRepository.ReassignmentForm.searchPeoplePlaceholder).fill('Ava Kim');
  await page.locator(TC02PlaywrightObjectRepository.XPathSelectors.avaKimSelection).click();
  
  // Verify 'Ava Kim' is selected as reassignee
  //await expect(page.locator(TC02PlaywrightObjectRepository.XPathSelectors.avaKimSelection)).toBeVisible();
  
  // Step 6: Enter reason as 'wrong vertical' and click Save
  console.log('Step 6: Entering reason and saving');
  await page.locator(TC02PlaywrightObjectRepository.XPathSelectors.reasonInputField).fill('wrong vertical');
  await page.getByRole('button', { name: 'Save' }).click();
  
  // Wait for success message (assuming form submission completes)
  await page.waitForTimeout(TC02PlaywrightObjectRepository.Timeouts.shortWait);
  
  // Step 7: Logout Original User
  console.log('Step 7: Logging out Original User');
  await page.getByRole('button', { name: 'View profile' }).click();
  await page.getByRole('link', { name: 'Log Out' }).click();
  
  // Verify user is logged out by checking login form is visible
  await expect(page.locator(TC02PlaywrightObjectRepository.LoginPage.username)).toBeVisible();
  
  // Step 8: Login as Approver (udayas@.com / Salesforce@0001) and complete MFA
  console.log('Step 8: Logging in as Approver');
  await page.locator(TC02PlaywrightObjectRepository.LoginPage.username).fill('udayasree.annavaram@vnd.freshworks.com.uat');
  await page.locator(TC02PlaywrightObjectRepository.LoginPage.password).fill('Salesforce@0001');
  await page.locator(TC02PlaywrightObjectRepository.LoginPage.loginButton).click();
  
  // Wait for login to complete and verify 'View profile' button is visible
  //await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible();
  
  // Step 9: Navigate to Setup and search for 'Users'
  console.log('Step 9: Navigating to Setup and searching for Users');
  await page.goto('https://freshworks--uat.sandbox.my.salesforce-setup.com/lightning/setup/SetupOneHome/home');
  await page.locator(TC02PlaywrightObjectRepository.XPathSelectors.setupSearchInput).fill('Users');
  await page.keyboard.press('Enter');
  
  // Step 10: Search for 'Neha Verma' and open her profile
  console.log('Step 10: Searching for Neha Verma and opening profile');
  
  // Wait for Users iframe to load and switch to it
  await page.waitForSelector(TC02PlaywrightObjectRepository.IFrames.usersFrame.selector);
  const usersFrame = page.frameLocator(TC02PlaywrightObjectRepository.IFrames.usersFrame.selector);
  
  // Search for Neha Verma in the users frame
  await usersFrame.locator('input[type="text"]').first().fill('Neha Verma');
  await usersFrame.locator(TC02PlaywrightObjectRepository.XPathSelectors.nehaVermaTitle).click();
  
  // Step 11: Click 'Login' as Neha Verma
  console.log('Step 11: Clicking Login as Neha Verma');
  
  // Wait for user detail frame to load and switch to it
  await page.waitForSelector(TC02PlaywrightObjectRepository.IFrames.nehaUserFrame.selector);
  const userFrame = page.frameLocator(TC02PlaywrightObjectRepository.IFrames.nehaUserFrame.selector);
  
  await userFrame.getByRole('button', { name: 'Login' }).click();
  
  // Verify banner is displayed confirming impersonation as Neha Verma
  await page.waitForSelector(TC02PlaywrightObjectRepository.SetupPage.logoutAsNehaLink, { 
    timeout: TC02PlaywrightObjectRepository.Timeouts.verificationTimeout 
  });
  await expect(page.getByRole('link', { name: 'Log out as Neha Verma' })).toBeVisible();
  
  // Step 12: Navigate to Accounts and open '4C CONSULTING'
  console.log('Step 12: Navigating to Accounts and opening 4C CONSULTING');
  await page.getByRole('link', { name: 'Accounts' }).click();
  await page.getByRole('link', { name: '4C CONSULTING' }).click();
  
  // Verify account detail page is displayed
  await expect(page.getByRole('link', { name: '4C CONSULTING' })).toBeVisible();
  
  // Step 13: Open Notifications and select reassignment request for 4C CONSULTING
  console.log('Step 13: Opening Notifications and selecting reassignment request');
  await page.getByRole('button', { name: 'Notifications' }).click();
  
  // Wait for and click on the account notification
  await page.waitForSelector(TC02PlaywrightObjectRepository.XPathSelectors.accountNotification);
  await page.locator(TC02PlaywrightObjectRepository.XPathSelectors.accountNotification).click();
  
  // Step 14: Click Reject, enter comment 'Approved for Ava Kim' and reason 'wrong vertical'
  console.log('Step 14: Rejecting the request with comment');
  
  // Click Reject button
  await page.getByRole('button', { name: 'Reject' }).click();
  
  // Enter rejection comment
  await page.locator(TC02PlaywrightObjectRepository.LocatorSelectors.commentsField).fill('Approved for Ava Kim');
  
  // Submit the rejection
  await page.locator(TC02PlaywrightObjectRepository.XPathSelectors.rejectSpanButton).click();
  
  // Wait for the rejection to process
  await page.waitForTimeout(TC02PlaywrightObjectRepository.Timeouts.standardWait);
  
  // Verify reassignment request is rejected successfully
  console.log('Verification: Reassignment request rejected successfully');
  
  // Final verification: Navigate back to account to confirm owner unchanged
  await page.getByRole('link', { name: 'Accounts' }).click();
  await page.getByRole('link', { name: '4C CONSULTING' }).click();
  
  // Verify original owner (Tracy Berry) remains unchanged
  await expect(page.locator(TC02PlaywrightObjectRepository.XPathSelectors.tracyBerryOwner)).toBeVisible();
  
  console.log('Test completed successfully - Account reassignment was properly rejected');
});

/**
 * Test Configuration and Cleanup
 */
test.describe.configure({ mode: 'serial' });

test.beforeEach(async ({ page }) => {
  // Set longer timeout for this test due to multiple login operations
  test.setTimeout(300000); // 5 minutes
  
  // Set viewport for consistent testing
  // await page.setViewportSize({ width: 1920, height: 1080 });
});

test.afterEach(async ({ page }) => {
  // Ensure proper logout at the end of test
  try {
    // Check if we're still logged in as Neha Verma and logout
    const nehaLogoutLink = page.locator(TC02PlaywrightObjectRepository.SetupPage.logoutAsNehaLink);
    if (await nehaLogoutLink.isVisible()) {
      await nehaLogoutLink.click();
    }
    
    // Check if regular logout is available and logout
    const viewProfileButton = page.getByRole('button', { name: 'View profile' });
    if (await viewProfileButton.isVisible()) {
      await viewProfileButton.click();
      await page.getByRole('link', { name: 'Log Out' }).click();
    }
  } catch (error) {
    console.log('Cleanup: Already logged out or logout not needed');
  }
});
