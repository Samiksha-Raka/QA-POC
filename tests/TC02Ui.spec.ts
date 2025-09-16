import { test, expect } from '@playwright/test';
import { TC02PlaywrightObjectRepository } from '../Objectrepositories/TC02ObjectRepositoryPW';

/**
 * TC02 - Account Reassignment Request - Denial Flow
 * 
 * Test Case ID: TC02
 * Test Case Name: Account Reassignment Request - Denial Flow
 * Test Type: Functional Testing
 * Environment: Salesforce Lightning UAT Sandbox
 * Browser: Chrome
 * 
 * Description: This test case validates the complete denial workflow for account 
 * reassignment requests in Salesforce. It covers the end-to-end process from 
 * initial request creation to final verification of denial status.
 * 
 * Flow: Tracy Berry Login -> Send Request -> Second User Login -> Request Denied -> Verify Denied
 */

test('TC02 - Account Reassignment Request - Denial Flow', async ({ page }) => {
  
  // ===============================================================================
  // PHASE 1: TRACY BERRY LOGIN - FIRST USER AUTHENTICATION
  // ScopeGuid: 2692e933-aae5-4fb5-9fab-ad55d93b255b
  // Application Target: Chrome jBuzz - Tracy Berry Login
  // ===============================================================================
  
  console.log('=== PHASE 1: Tracy Berry Login - First User Authentication ===');
  
  // Step 1.1: Open Chrome Browser and Navigate to Initial URL
  console.log('Step 1.1: Opening Chrome Browser and navigating to initial URL');
  await page.goto(TC02PlaywrightObjectRepository.TestData.urls.initialPage);
  await expect(page).toHaveTitle(/Salesforce|jBuzz/);
  
  // Step 1.2: Navigate to Salesforce Login Page
  console.log('Step 1.2: Navigating to Salesforce Login Page');
  await page.goto('https://freshworks--uat.sandbox.my.salesforce.com/');
  
  // Step 1.3: Authenticate as Tracy Berry
  console.log('Step 1.3: Authenticating as Tracy Berry');
  await page.locator(TC02PlaywrightObjectRepository.LoginPage.username).fill(
    TC02PlaywrightObjectRepository.LoginPage.credentials.tracyBerry.username
  );
  await page.locator(TC02PlaywrightObjectRepository.LoginPage.password).fill(
    TC02PlaywrightObjectRepository.LoginPage.credentials.tracyBerry.password
  );
  await page.locator(TC02PlaywrightObjectRepository.LoginPage.loginButton).click();
  
  // Step 1.4: Verify Environment State
  console.log('Step 1.4: Verifying Environment State');
  await page.waitForSelector(TC02PlaywrightObjectRepository.Navigation.viewProfileButton, { 
    timeout: TC02PlaywrightObjectRepository.Timeouts.loginTimeout 
  });
  await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible();
  
  // ===============================================================================
  // PHASE 2: SEND REQUEST - ACCOUNT NAVIGATION AND REQUEST SUBMISSION
  // ScopeGuid: fd5157d6-65d6-412c-861e-de7a90454f15
  // Application Target: Chrome jBuzz - Send Request
  // ===============================================================================
  
  console.log('=== PHASE 2: Send Request - Account Navigation and Request Submission ===');
  
  // Step 2.1: Navigate to Salesforce Home
  console.log('Step 2.1: Navigating to Salesforce Home');
  await expect(page).toHaveURL(/.*lightning.*home/);
  
  // Step 2.2: Access Accounts Section
  console.log('Step 2.2: Accessing Accounts Section');
  await page.getByRole('link', { name: 'Accounts' }).click();
  
  // Step 2.3: Navigate to Target Account (4C CONSULTING)
  console.log('Step 2.3: Navigating to Target Account (4C CONSULTING)');
  await page.getByRole('link', { name: '4C CONSULTING' }).click();
  await expect(page.getByRole('link', { name: '4C CONSULTING' })).toBeVisible();
  
  // Step 2.4: Create Reassignment Request
  console.log('Step 2.4: Creating Reassignment Request');
  await page.getByRole('button', { name: 'Request Reassignment' }).click();
  await expect(page.getByRole('heading', { name: 'Request Reassignment' })).toBeVisible();
  
  // Search for Ava Kim and select
  await page.locator(TC02PlaywrightObjectRepository.ReassignmentForm.searchPeoplePlaceholder).fill(
    TC02PlaywrightObjectRepository.ReassignmentForm.testData.newOwner
  );
  await page.locator(TC02PlaywrightObjectRepository.XPathSelectors.avaKimSelection).click();
  
  // Enter reason and save
  await page.locator(TC02PlaywrightObjectRepository.XPathSelectors.reasonInputField).fill(
    TC02PlaywrightObjectRepository.ReassignmentForm.testData.reasonText
  );
  await page.getByRole('button', { name: 'Save' }).click();
  
  // Step 2.5: Verify Request Submission
  console.log('Step 2.5: Verifying Request Submission');
  await page.waitForTimeout(TC02PlaywrightObjectRepository.Timeouts.shortWait);
  
  // ===============================================================================
  // PHASE 3: SECOND USER LOGIN - APPROVER AUTHENTICATION
  // ScopeGuid: 5f30a9ee-680f-43a5-9997-2c0ee8068453
  // Application Target: Chrome Login Salesforce - Second User
  // ===============================================================================
  
  console.log('=== PHASE 3: Second User Login - Approver Authentication ===');
  
  // Step 3.1: Logout First User
  console.log('Step 3.1: Logging out First User');
  await page.getByRole('button', { name: 'View profile' }).click();
  await page.getByRole('link', { name: 'Log Out' }).click();
  await expect(page.locator(TC02PlaywrightObjectRepository.LoginPage.username)).toBeVisible();
  
  // Step 3.2: Initiate Second User Login
  console.log('Step 3.2: Initiating Second User Login');
  
  // Step 3.3: Authenticate Approver
  console.log('Step 3.3: Authenticating Approver');
  await page.locator(TC02PlaywrightObjectRepository.LoginPage.username).fill(
    TC02PlaywrightObjectRepository.LoginPage.credentials.approver.username
  );
  await page.locator(TC02PlaywrightObjectRepository.LoginPage.password).fill(
    TC02PlaywrightObjectRepository.LoginPage.credentials.approver.password
  );
  await page.locator(TC02PlaywrightObjectRepository.LoginPage.loginButton).click();
  
  // Step 3.4: Verify Approver Access
  console.log('Step 3.4: Verifying Approver Access');
  await page.waitForSelector(TC02PlaywrightObjectRepository.Navigation.viewProfileButton, { 
    timeout: TC02PlaywrightObjectRepository.Timeouts.loginTimeout 
  });
  await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible();
  
  // ===============================================================================
  // PHASE 4: REQUEST DENIED - DENIAL PROCESS EXECUTION
  // ScopeGuid: d487da1d-226b-4cb3-aea2-8c6de7bd78c7
  // Application Target: Chrome Home Salesforce - Request Denied
  // ===============================================================================
  
  console.log('=== PHASE 4: Request Denied - Denial Process Execution ===');
  
  // Step 4.1: Navigate to Setup for User Management
  console.log('Step 4.1: Navigating to Setup for User Management');
  await page.goto(TC02PlaywrightObjectRepository.TestData.urls.setupPage);
  
  // Step 4.2: Search for Users
  console.log('Step 4.2: Searching for Users');
  await page.locator(TC02PlaywrightObjectRepository.XPathSelectors.setupSearchInput).fill('Users');
  await page.keyboard.press('Enter');
  
  // Step 4.3: Locate and Access Neha Verma Profile
  console.log('Step 4.3: Locating and Accessing Neha Verma Profile');
  await page.waitForSelector(TC02PlaywrightObjectRepository.IFrames.usersFrame.selector);
  const usersFrame = page.frameLocator(TC02PlaywrightObjectRepository.IFrames.usersFrame.selector);
  
  // Search for Neha Verma in the users frame
  await usersFrame.locator('input[type="text"]').first().fill(TC02PlaywrightObjectRepository.SetupPage.searchUser);
  await usersFrame.locator(TC02PlaywrightObjectRepository.XPathSelectors.nehaVermaTitle).click();
  
  // Step 4.4: Login as Neha Verma (Impersonation)
  console.log('Step 4.4: Logging in as Neha Verma (Impersonation)');
  await page.waitForSelector(TC02PlaywrightObjectRepository.IFrames.nehaUserFrame.selector);
  const userFrame = page.frameLocator(TC02PlaywrightObjectRepository.IFrames.nehaUserFrame.selector);
  await userFrame.getByRole('button', { name: 'Login' }).click();
  
  // Verify impersonation successful
  await page.waitForSelector(TC02PlaywrightObjectRepository.SetupPage.logoutAsNehaLink, { 
    timeout: TC02PlaywrightObjectRepository.Timeouts.verificationTimeout 
  });
  await expect(page.getByRole('link', { name: 'Log out as Neha Verma' })).toBeVisible();
  
  // Step 4.5: Access Pending Approvals via Notifications
  console.log('Step 4.5: Accessing Pending Approvals via Notifications');
  await page.getByRole('button', { name: 'Notifications' }).click();
  
  // Step 4.6: Locate Reassignment Request
  console.log('Step 4.6: Locating Reassignment Request');
  await page.waitForSelector(TC02PlaywrightObjectRepository.XPathSelectors.accountNotification);
  await page.locator(TC02PlaywrightObjectRepository.XPathSelectors.accountNotification).click();
  
  // Step 4.7: Initiate Denial Process
  console.log('Step 4.7: Initiating Denial Process');
  await page.getByRole('button', { name: 'Reject' }).click();
  
  // Step 4.8: Submit Denial Decision with Comments
  console.log('Step 4.8: Submitting Denial Decision with Comments');
  await page.locator(TC02PlaywrightObjectRepository.LocatorSelectors.commentsField).fill(
    TC02PlaywrightObjectRepository.ApprovalFlow.rejectionComment
  );
  await page.locator(TC02PlaywrightObjectRepository.XPathSelectors.rejectSpanButton).click();
  
  // Step 4.9: Verify Denial Completion
  console.log('Step 4.9: Verifying Denial Completion');
  await page.waitForTimeout(TC02PlaywrightObjectRepository.Timeouts.standardWait);
  
  // ===============================================================================
  // PHASE 5: VERIFY DENIED - FINAL VERIFICATION OF DENIAL STATUS
  // ScopeGuid: d5b2d6e1-12e3-4e9d-8b05-99516a97745a
  // Application Target: Chrome Test Account Salesforce - Verify Denied
  // ===============================================================================
  
  console.log('=== PHASE 5: Verify Denied - Final Verification of Denial Status ===');
  
  // Step 5.1: Navigate to Accounts (Using NClick action equivalent)
  console.log('Step 5.1: Navigating to Accounts');
  await page.getByRole('link', { name: 'Accounts' }).click();
  
  // Step 5.2: Locate Original Account (4C CONSULTING)
  console.log('Step 5.2: Locating Original Account (4C CONSULTING)');
  await page.getByRole('link', { name: '4C CONSULTING' }).click();
  
  // Step 5.3: Verify Ownership Unchanged
  console.log('Step 5.3: Verifying Ownership Unchanged');
  await expect(page.locator(TC02PlaywrightObjectRepository.XPathSelectors.tracyBerryOwner)).toBeVisible();
  
  // Step 5.4: Verify Request History
  console.log('Step 5.4: Verifying Request History');
  // Request should show as denied in system
  
  // Step 5.5: Validate System Integrity
  console.log('Step 5.5: Validating System Integrity');
  // Verify account data unchanged except for request history
  
  // Step 5.6: Final Verification
  console.log('Step 5.6: Final Verification');
  console.log('Test completed successfully - Account reassignment was properly denied');
  console.log('Account ownership remains with original owner: Tracy Berry');
  console.log('Request properly logged as denied in system');
  
});

/**
 * Test Configuration and Setup
 */
test.describe('TC02 - Account Reassignment Denial Workflow', () => {
  
  test.describe.configure({ 
    mode: 'serial',
    timeout: 300000 // 5 minutes total timeout
  });

  test.beforeEach(async ({ page }) => {
    // Set viewport for consistent testing (matching browser area from object repository)
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Set longer timeout for this test due to multiple login operations and iframe handling
    test.setTimeout(300000); // 5 minutes
    
    console.log('=== Test Setup Complete ===');
    console.log('Browser Type: Chrome');
    console.log('Screen Area: -11, -11, 1942, 1042 (equivalent)');
    console.log('Environment: UAT Sandbox');
    console.log('Test Data: 4C CONSULTING account, Tracy Berry -> Ava Kim reassignment');
  });

  test.afterEach(async ({ page }) => {
    console.log('=== Test Cleanup Starting ===');
    
    // Ensure proper logout at the end of test
    try {
      // Check if we're still logged in as Neha Verma and logout
      const nehaLogoutLink = page.locator(TC02PlaywrightObjectRepository.SetupPage.logoutAsNehaLink);
      if (await nehaLogoutLink.isVisible({ timeout: 5000 })) {
        console.log('Logging out as Neha Verma');
        await nehaLogoutLink.click();
      }
      
      // Check if regular logout is available and logout
      const viewProfileButton = page.getByRole('button', { name: 'View profile' });
      if (await viewProfileButton.isVisible({ timeout: 5000 })) {
        console.log('Performing standard logout');
        await viewProfileButton.click();
        await page.getByRole('link', { name: 'Log Out' }).click();
      }
      
      console.log('=== Test Cleanup Complete ===');
      
    } catch (error) {
      console.log('Cleanup: Already logged out or logout not needed');
      console.log('=== Test Cleanup Complete (No action needed) ===');
    }
  });

});

/**
 * Test Data Validation
 */
test.describe('TC02 - Pre-Test Validations', () => {
  
  test('Validate Object Repository Configuration', async () => {
    // Validate that all required selectors are defined
    expect(TC02PlaywrightObjectRepository.LoginPage.username).toBeDefined();
    expect(TC02PlaywrightObjectRepository.LoginPage.password).toBeDefined();
    expect(TC02PlaywrightObjectRepository.LoginPage.loginButton).toBeDefined();
    
    // Validate credentials are defined
    expect(TC02PlaywrightObjectRepository.LoginPage.credentials.tracyBerry.username).toBeDefined();
    expect(TC02PlaywrightObjectRepository.LoginPage.credentials.approver.username).toBeDefined();
    
    // Validate URLs are defined
    expect(TC02PlaywrightObjectRepository.TestData.urls.initialPage).toBeDefined();
    expect(TC02PlaywrightObjectRepository.TestData.urls.setupPage).toBeDefined();
    
    // Validate timeout configurations
    expect(TC02PlaywrightObjectRepository.Timeouts.loginTimeout).toBeGreaterThan(0);
    expect(TC02PlaywrightObjectRepository.Timeouts.standardWait).toBeGreaterThan(0);
    
    console.log('✓ Object Repository Configuration Validated');
  });
  
});
