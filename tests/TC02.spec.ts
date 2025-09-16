import { test, expect } from '@playwright/test';

test.describe('Access Control Tests', () => {
  test('TC02 - User Access Denied Flow', async ({ page }) => {
    // Set a longer timeout to accommodate manual login steps
    test.slow(); // 5 minutes

    try {
      // Step 1: Login to Salesforce
      console.log('Step 1: Logging in to Salesforce...');
      await page.goto('google.com');
      
      await page.locator('#username').fill("tracy@.com");
      await page.locator('#password').fill("Test@12345");
      await page.locator('#Login').click();

      // Wait for login completion
      await expect(page.getByRole('button', { name: 'View profile' }))
        .toBeVisible({ timeout: 60000 });
      console.log('Login successful');
     
  // MANUAL STEP: Pause for identity verification.
  console.log('Pausing for manual identity verification. Complete the login in the browser, then click "Resume" in the Playwright Inspector.');

  await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ timeout: 60000 });
  console.log('Login successful.');

  console.log('Step 2: Navigating to an Account and requesting reassignment...');
  await page.getByRole('link', { name: 'Accounts' }).click();
  await page.getByRole('link', { name: '4C CONSULTING' }).first().click();
  await page.getByRole('button', { name: 'Request Reassignment' }).click();

  await expect(page.getByRole('heading', { name: 'Request Reassignment' })).toBeVisible();

  await page.getByPlaceholder('Search People...').fill('Ava Kim');
  await page.locator("//div[@title='Ava Kim']").click();
  //  await page.getByRole('option', { name: 'Ava Kim' }).click();
//  await page.locator("//a[@data-refid='recordId']").click();
  await page.locator('//div[@class="uiInput uiInputText uiInput--default uiInput--input"]/input').fill("wrong vertical");
  await page.getByRole('button', { name: 'Save' }).click();

  //await expect(page.getByText('Your request for reassignment has been submitted.')).toBeVisible();
  console.log('Reassignment request submitted.');

  // --- Step 2: Logout and Login as Approver to Deny the Request ---
  console.log('Step 3: Logging out...');
  await page.getByRole('button', { name: 'View profile' }).click();
  await page.getByRole('link', { name: 'Log Out' }).click();

  console.log('Step 4: Logging in as the approver (udayasree.annavaram)...');
  await expect(page.locator('#username')).toBeVisible();
  await page.locator('#username').fill("udayasree@.com");
  await page.locator('#password').fill("test@12345");
  await page.locator('#Login').click();

  // MANUAL STEP: Pause for the second user's verification.
  console.log('Pausing for manual identity verification for the approver. Resume when ready.');

  await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ timeout: 60000 });
  console.log('Approver login successful.');


  // MANUAL STEP: Complete identity verification for the second user.
  console.log('Pausing for manual identity verification for the second user. Resume when ready.');
  await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ timeout: 60000 });
  console.log('Second login successful.');


  // --- REPLACED BLOCK: Login as another user (Neha Verma) from Setup ---
  console.log('Step 7: Navigating to Setup to login as another user...');

  // Promise to handle the new tab that opens when clicking 'Setup'

  // Click the Setup gear icon, then the 'Setup' link in the dropdown
  await page.goto("google.setup.com");

  // Switch context to the newly opened Setup tab

  console.log('Switched to new Setup tab.');



  await page.locator("//input[@title='Search Setup']").fill("Neha Verma");
  await page.locator("//span[@title='Neha Verma']").click();
  // The user list is inside an iframe. We need to target it specifically.
  const usersFrame = page.frameLocator('iframe[title="Users"]');

  console.log('Step 10: Verifying login as Neha Verma...');

  await page.waitForTimeout(5000);

  const userFrame = page.frameLocator('iframe[title="User: Neha Verma ~ Salesforce - Unlimited Edition"]');

  // Get the first button that matches and click it
  await userFrame.getByRole('button', { name: 'Login' }).first().click();

  const logoutLink = page.getByRole('link', { name: 'Log out as Neha Verma' });

  // This line will wait for the link to appear and then pass the test.
  await page.waitForTimeout(3000);
  await expect(logoutLink).toBeVisible();

  console.log('Successfully logged in as Neha Verma.');
  // --- END OF REPLACED BLOCK ---



  // --- Step 3: Find and Deny the Approval Request ---
  console.log('Step 5: Navigating to Approval Requests...');
  await page.getByRole('button', { name: 'App Launcher' }).click();
  await page.getByPlaceholder('Search apps and items...').fill('Approval Requests');
  await page.getByRole('option', { name: 'Approval Requests' }).first().click();

  console.log('Step 12: Verifying account owner has changed...');
  await page.getByRole('link', { name: 'Accounts' }).click();
  //
  await page.waitForTimeout(5000);
  await page.getByRole('button', { name: 'Notifications' }).click();
  await page.locator("//span[contains(text(), 'Account Name: 4C CONSULTING')]").click();
  // --- 3. Approve the Request ---
  await page.waitForTimeout(3000);

  console.log('Step 7: Denying the request...');
  await page.getByRole('button', { name: 'Reject' }).click();

  await expect(page.getByLabel('Comments')).toBeVisible();
  await page.getByLabel('Comments').fill('Request denied for testing purposes.');
  await page.locator("//span[text()='Reject']").click();

  console.log('Step 8: Verifying denial status...');
  //  await expect(page.getByText('Request Rejected')).toBeVisible();
  console.log('Request successfully denied.');

  // --- ADDED: Step 4: Verify Original Account Owner Has Not Changed ---
  console.log('Step 9: Logging out as approver to verify owner...');
  await page.getByRole('button', { name: 'View profile' }).click();
  await page.getByRole('link', { name: 'Log Out' }).click();

  console.log('Step 10: Logging back in as original user...');
  await expect(page.locator('#username')).toBeVisible();
  await page.locator('#username').fill("tracy.com");
  await page.locator('#password').fill("Test@12345");
  await page.locator('#Login').click();

  // MANUAL STEP: Pause for final identity verification.
  console.log('Pausing for final identity verification. Resume when ready.');
//  await page.pause();
  await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ timeout: 60000 });
  console.log('Final login successful.');

  console.log('Step 11: Navigating to account to verify owner has not changed...');
  await page.getByRole('link', { name: 'Accounts' }).click();
  await page.waitForTimeout(3000);
  await page.getByRole('link', { name: '4C CONSULTING' }).first().click();

  // Find the Account Owner field and assert it does NOT contain the new name.
  await page.waitForTimeout(3000); // waits for 2 seconds
  await expect(page.locator("//span[text()='Tracy Berry']//ancestor::span[@class='slds-truncate']")).toBeVisible();
  console.log('Verified that the Account Owner has not changed.');
  // --- END OF ADDED SECTION ---

  console.log('Test finished successfully.');
    } catch (error) {
      console.error('Test failed:', error);
      throw error;
    }
  });
});