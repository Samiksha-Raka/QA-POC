// import { test, expect } from '@playwright/test';

// test('TC01_Combined Reassignment Flow', async ({ page }) => {
//   test.slow(); // 3 minutes timeout for the whole test

//   // --- 1. Login as Original User & Send Reassignment Request ---
//   console.log('Step 1: Logging in as the original user...');
//   await page.goto("https://Google.com");

//   await page.locator('#username').fill("tracy.berry@.com");
//   await page.locator('#password').fill("Test@12345");
//   await page.locator('#Login').click();

//   // MANUAL STEP: Complete identity verification for the first user.
//   console.log('Pausing for manual identity verification. Resume the test once on the Salesforce home page.');

//   await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ timeout: 60000 });
//   console.log('Login successful.');

//   console.log('Step 2: Navigating to Accounts and selecting an account...');
//   await page.getByRole('link', { name: 'Accounts' }).click();

//   await page.getByRole('link', { name: '4C CONSULTING' }).first().click();

//   console.log('Step 3: Requesting reassignment...');
// await page.getByRole('button', { name: 'Request Reassignment' }).click();

// await page.getByPlaceholder('Search People...').fill('Ava Kim');
// await page.waitForTimeout(5000);

// // Click the link that contains "Ava Kim" text
// await page.locator('a:has-text("Ava Kim")').first().click();

// await page.locator('//div[@class="uiInput uiInputText uiInput--default uiInput--input"]/input').fill("wrong vertical");
// await page.getByRole('button', { name: 'Save' }).click();


// //   console.log('Step 3: Requesting reassignment...');
// //   await page.getByRole('button', { name: 'Request Reassignment' }).click();

// //   await page.getByPlaceholder('Search People...').fill('Ava Kim');
// //     await page.waitForTimeout(5000);
// //   await page.getByRole('option', { name: 'Ava Kim' }).click();

// // //   await page.pause();
// //   await page.locator('//div[@class="uiInput uiInputText uiInput--default uiInput--input"]/input').fill("wrong vertical");
// //   await page.locator("//h1[text()='User Results']//following::a[text()='Ava Kim']").click();
// //   await page.getByRole('button', { name: 'Save' }).click();

//   console.log('Step 4: Verifying success message...');

//   // --- 2. Logout and Login as Approver (Assumed) ---
//   console.log('Step 5: Logging out...');
//   await page.getByRole('button', { name: 'View profile' }).click();
//   await page.getByRole('link', { name: 'Log Out' }).click();

//   console.log('Step 6: Logging in as the second user (approver)...');
//   await page.locator('#username').fill("udayas@.com");
//   await page.locator('#password').fill("Salesforce@0001");
//   await page.locator('#Login').click();

//   console.log('Pausing for manual identity verification for the second user. Resume when ready.');
//   await expect(page.getByRole('button', { name: 'View profile' })).toBeVisible({ timeout: 60000 });
//   console.log('Second login successful.');

//   // --- REPLACED BLOCK: Login as another user (Neha Verma) from Setup ---
//   console.log('Step 7: Navigating to Setup to login as another user...');

//   await page.goto("https://google.com"); // Changed to Google for placeholder

//   // Switch context to the newly opened Setup tab

//   console.log('Switched to new Setup tab.');

//   await page.getByPlaceholder('Quick Find').fill('Users');
// //  await page.locator("//input[@class='filter-box input']").press('Enter');
//   //await page.locator("//mark[text()='Users']").nth(2).click();



//   await page.locator("//input[@title='Search Setup']").fill("Neha Verma");
//   await page.locator("//span[@title='Neha Verma']").click();
//   // The user list is inside an iframe. We need to target it specifically.
//   const usersFrame = page.frameLocator('iframe[title="Users"]');

//   console.log('Step 10: Verifying login as Neha Verma...');
//   // Salesforce displays a banner at the top of the page when impersonating
//   // Selects the 4th input element (index 3)
//   await page.waitForTimeout(5000);
//   //await page.locator("//td[@id='topButtonRow']//input").nth(4).click();
//   // 1. Locate the frame by its stable title
//   // Locate the frame by its stable title
//   const userFrame = page.frameLocator('iframe[title="User: Neha Verma ~ Salesforce - Unlimited Edition"]');


//   await userFrame.getByRole('button', { name: 'Login' }).first().click();

//   const logoutLink = page.getByRole('link', { name: 'Log out as Neha Verma' });


//   await page.waitForTimeout(3000);
//   await expect(logoutLink).toBeVisible();

//   console.log('Successfully logged in as Neha Verma.');


//   console.log('Step 12: Verifying account owner has changed...');
//   await page.getByRole('link', { name: 'Accounts' }).click();
//   //
//   await page.waitForTimeout(5000);
//   await page.getByRole('button', { name: 'Notifications' }).click();
//   await page.locator("//span[contains(text(), 'Account Name: 4C CONSULTING')]").click();
//   // --- 3. Approve the Request ---
//   await page.waitForTimeout(3000);
//   //  console.log('Step 7: Navigating to Approval Requests and approving...');
//   // await page.getByRole('button', { name: 'App Launcher' }).click();
//   // await page.getByPlaceholder('Search apps and items...').fill('Approval Requests');
//   // await page.getByRole('option', { name: 'Approval Requests' }).first().click();

//   // We need a way to identify the correct request to approve. This is a placeholder.
//   //  await page.getByRole('link', { name: 'Account Reassignment for 4C CONSULTING' }).first().click();

//   await page.getByRole('button', { name: 'Approve' }).click();
//   await page.getByLabel('Comments').fill('Approved for Ava Kim');
//   await page.locator("//textarea[@class='inputTextArea cuf-messageTextArea textarea']").fill("wrong vertical");
//   await page.locator("//span[text()='Approve']").click();

//   console.log('Step 8: Verifying approval...');
// //  await expect(page.getByText('Request Approved')).toBeVisible({ timeout: 5000 });
//   console.log('Test finished. Further verification steps can be added.');
// });