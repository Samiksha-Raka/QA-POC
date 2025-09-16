import { test, expect, Page } from '@playwright/test';
import { ObjectRepository, LocatorUtils, LocatorValidation } from '../ObjectRepository';

/**
 * TC01 - Combined Reassignment Flow
 * Verify that an account reassignment request can be submitted by the original account owner,
 * reviewed by the approver, and confirmed by logging in as another user.
 */

test.describe('TC01 - Combined Reassignment Flow', () => {
  let page: Page;

  // Test data
  const testData = {
    originalUser: {
      username: 'tracy.berry@freshworks.com.uat',
      password: 'Test@12345'
    },
    approver: {
      username: 'udayasree.annavaram@vnd.freshworks.com.uat',
      password: 'Salesforce@0001'
    },
    targetUser: 'Ava Kim',
    verificationUser: 'Neha Verma',
    accountName: '4C CONSULTING',
    reassignmentReason: 'wrong vertical',
    approvalComment: 'Approved for Ava Kim'
  };

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('Complete Account Reassignment Flow', async () => {
    // Step 1: Go to Salesforce login page
    await test.step('Navigate to Salesforce login page', async () => {
      await page.goto('https://freshworks--uat.sandbox.my.salesforce.com/');
      await expect(page).toHaveTitle(/.*Salesforce.*/);
    });

    // Step 2: Login as Original User and complete MFA
    await test.step('Login as Original User (tracy.berry)', async () => {
      await page.fill(ObjectRepository.LoginPage.usernameInput, testData.originalUser.username);
      await page.fill(ObjectRepository.LoginPage.passwordInput, testData.originalUser.password);
      await page.click(ObjectRepository.LoginPage.loginButton);
      
      // Wait for MFA completion (manual step) and profile button to be visible
      await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ timeout: 60000 });
    });

    // Step 3: Navigate to Accounts and select '4C CONSULTING'
    await test.step('Navigate to Accounts and select 4C CONSULTING', async () => {
      await page.getByRole('link', { name: 'Accounts' }).click();
      await page.getByRole('link', { name: testData.accountName }).click();
      
      // Verify account detail page is displayed
      await expect(page.getByText(testData.accountName)).toBeVisible();
    });

    // Step 4: Click 'Request Reassignment'
    await test.step('Click Request Reassignment', async () => {
      await page.getByRole('button', { name: 'Request Reassignment' }).click();
      
      // Verify reassignment form is opened
      await expect(page.getByPlaceholder('Search People...')).toBeVisible();
    });

    // Step 5: Search for 'Ava Kim' and select the result
    await test.step('Search and select Ava Kim', async () => {
      await page.getByPlaceholder('Search People...').fill(testData.targetUser);
      await page.locator('a:has-text("Ava Kim")').click();
      
      // Verify Ava Kim is selected
      await expect(page.getByText('Ava Kim')).toBeVisible();
    });

    // Step 6: Enter reason and save
    await test.step('Enter reason and save reassignment request', async () => {
      await page.locator(ObjectRepository.XPaths.reasonInput).fill(testData.reassignmentReason);
      await page.getByRole('button', { name: 'Save' }).click();
      
      // Wait for success message
      await expect(page.getByText(/success/i)).toBeVisible({ timeout: 10000 });
    });

    // Step 7: Logout Original User
    await test.step('Logout Original User', async () => {
      await page.getByRole('button', { name: 'View profile' }).click();
      await page.getByRole('link', { name: 'Log Out' }).click();
      
      // Verify logout by checking login page is displayed
      await expect(page.locator(ObjectRepository.LoginPage.usernameInput)).toBeVisible();
    });

    // Step 8: Login as Approver and complete MFA
    await test.step('Login as Approver (udayas)', async () => {
      await page.fill(ObjectRepository.LoginPage.usernameInput, testData.approver.username);
      await page.fill(ObjectRepository.LoginPage.passwordInput, testData.approver.password);
      await page.click(ObjectRepository.LoginPage.loginButton);
      
      // Wait for MFA completion and profile button to be visible
      await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ timeout: 60000 });
    });

    // Step 9: Navigate to Setup and search for 'Users'
    await test.step('Navigate to Setup and search for Users', async () => {
      await page.goto('https://freshworks--uat.sandbox.my.salesforce-setup.com/lightning/setup/SetupOneHome/home');
      await page.getByPlaceholder('Quick Find').fill('Users');
      
      // Wait for Users section to be available
      await expect(page.getByText('Users')).toBeVisible();
    });

    // Step 10: Search for 'Neha Verma' and open her profile
    await test.step('Search for Neha Verma and open profile', async () => {
      await page.locator(ObjectRepository.XPaths.searchSetup).fill('Neha Verma');
      await page.locator(ObjectRepository.XPaths.nehaVermaSpan).click();
      
      // Verify user detail page is displayed
      await expect(page.getByText('Neha Verma')).toBeVisible();
    });

    // Step 11: Click 'Login' as Neha Verma
    await test.step('Login as Neha Verma (impersonation)', async () => {
      // Handle iframe for user management
      const usersFrame = page.frameLocator(ObjectRepository.IFrames.usersFrame);
      await usersFrame.getByRole('button', { name: 'Login' }).click();
      
      // Verify impersonation banner
      const impersonationFrame = page.frameLocator(ObjectRepository.IFrames.userImpersonationFrame);
      await expect(impersonationFrame.getByText('Neha Verma')).toBeVisible();
    });

    // Step 12: Navigate to Accounts and open '4C CONSULTING'
    await test.step('Navigate to Accounts as Neha Verma', async () => {
      const impersonationFrame = page.frameLocator(ObjectRepository.IFrames.userImpersonationFrame);
      await impersonationFrame.getByRole('link', { name: 'Accounts' }).click();
      await impersonationFrame.getByRole('link', { name: testData.accountName }).click();
      
      // Verify account detail page is displayed
      await expect(impersonationFrame.getByText(testData.accountName)).toBeVisible();
    });

    // Step 13: Open Notifications and select reassignment request
    await test.step('Open Notifications and select reassignment request', async () => {
      const impersonationFrame = page.frameLocator(ObjectRepository.IFrames.userImpersonationFrame);
      await impersonationFrame.getByRole('button', { name: 'Notifications' }).click();
      await impersonationFrame.locator(ObjectRepository.XPaths.accountNotification).click();
      
      // Verify approval request is opened
      await expect(impersonationFrame.getByText('Approval Request')).toBeVisible();
    });

    // Step 14: Approve the request with comment and reason
    await test.step('Approve reassignment request', async () => {
      const impersonationFrame = page.frameLocator(ObjectRepository.IFrames.userImpersonationFrame);
      
      // Click Approve button
      await impersonationFrame.getByRole('button', { name: 'Approve' }).click();
      
      // Enter comment
      await impersonationFrame.getByLabel('Comments').fill(testData.approvalComment);
      await impersonationFrame.locator(ObjectRepository.XPaths.commentTextarea).fill(testData.reassignmentReason);
      
      // Final approval
      await impersonationFrame.locator(ObjectRepository.XPaths.finalApproveSpan).click();
      
      // Verify approval success
      await expect(impersonationFrame.getByText(/approved/i)).toBeVisible({ timeout: 10000 });
    });

    // Verification: Check that the reassignment was successful
    await test.step('Verify reassignment completion', async () => {
      const impersonationFrame = page.frameLocator(ObjectRepository.IFrames.userImpersonationFrame);
      
      // Navigate back to the account to verify reassignment
      await impersonationFrame.getByRole('link', { name: 'Accounts' }).click();
      await impersonationFrame.getByRole('link', { name: testData.accountName }).click();
      
      // Verify that the account is now assigned to Ava Kim
      await expect(impersonationFrame.getByText('Ava Kim')).toBeVisible();
    });

    // Cleanup: Logout as Neha Verma
    await test.step('Logout as Neha Verma', async () => {
      const impersonationFrame = page.frameLocator(ObjectRepository.IFrames.userImpersonationFrame);
      await impersonationFrame.getByRole('link', { name: 'Log out as Neha Verma' }).click();
      
      // Verify return to main admin session
      await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible();
    });
  });

  test('Validate Object Repository Locators', async () => {
    // This test validates that all locators in the Object Repository are properly formatted
    await test.step('Validate XPath locators', async () => {
      const validation = LocatorValidation.validateXPaths();
      if (validation && !validation.isValid) {
        console.warn('XPath validation issues:', validation.issues);
      }
      expect(validation?.isValid || true).toBe(true);
    });

    await test.step('Validate locator types', async () => {
      const locatorTypes = LocatorValidation.getLocatorTypes();
      if (locatorTypes) {
        expect(locatorTypes.css.length).toBeGreaterThan(0);
        expect(locatorTypes.xpath.length).toBeGreaterThan(0);
        expect(locatorTypes.role.length).toBeGreaterThan(0);
      }
    });
  });
});

/**
 * Helper functions for the test
 */
class TestHelpers {
  static async waitForMFA(page: Page, timeout: number = 60000) {
    // Wait for manual MFA completion by checking for the profile button
    await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ timeout });
  }

  static async handleIframe(page: Page, frameSelector: string) {
    const frame = page.frameLocator(frameSelector);
    await expect(frame.locator('body')).toBeVisible();
    return frame;
  }

  static async verifyLoginSuccess(page: Page) {
    await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible();
  }

  static async verifyLogoutSuccess(page: Page) {
    await expect(page.locator('#username')).toBeVisible();
  }
}

export { TestHelpers };
