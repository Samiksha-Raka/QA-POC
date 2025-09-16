import { test, expect } from '@playwright/test';

test('Admin and BDM Lead Conversion and Export Workflow', async ({ page }) => {
  // 1. Login as Admin and go to Leads Module, open related Lead
 await page.goto('https://freshworks--uat.sandbox.lightning.force.com/lightning/r/CampaignMember/00vDG000008vHHnYAM/view');
  await page.fill('input#username', 'udayasree.annavaram@vnd.freshworks.com.uat');
  await page.fill('input#password', 'Salesforce@0001');
  await page.click('input#Login');
//  await page.pause();
  await page.click('a[title="Leads"]');
  await page.waitForTimeout(1000);
  await page.locator('//a[@title="August 2025"]').first().click();

  // 2. Change Owner to BDM User
 

  // Click the Setup gear icon, then the 'Setup' link in the dropdown
  await page.goto("https://freshworks--uat.sandbox.my.salesforce-setup.com/lightning/setup/SetupOneHome/home");

  // Switch context to the newly opened Setup tab

  console.log('Switched to new Setup tab.');

  await page.getByPlaceholder('Quick Find').fill('Users');
  await page.locator("//input[@class='filter-box input']").press('Enter');
//  await page.locator("//mark[text()='Users']").nth(2).click();
  await page.locator("(//div[@class='slds-tree__item item'])[8]").click();
  // --- End of Corrected Block ---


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
  // 3. Log out and log in as BDM User
 

  // 4. Convert Lead into Account, Contact, and Opportunity
  await page.click('a[title="Leads"]');
  await page.waitForTimeout(1000);
  await page.locator('table tr:first-child a').click(); // Open the same lead
  await page.click('button:has-text("Convert")');

  // 5. Click on select Converted status
  await page.click('select#convertedStatus');
  await page.selectOption('select#convertedStatus', { label: 'Converted' });

  // 6. Click on convert
  await page.click('button:has-text("Convert")');
  await page.waitForTimeout(2000);

  // 7. Go to Account
  await page.click('a[title="Accounts"]');
  await page.waitForTimeout(1000);
  await page.locator('table tr:first-child a').click(); // Open related account

  // 8. Go to ZoomInfo Tab
  await page.click('a[title="ZoomInfo"]');
  await page.waitForTimeout(1000);

  // 9. Go to Employees
  await page.click('a[title="Employees"]');
  await page.waitForTimeout(1000);

  // 10. Click on Export Option
  await page.click('button:has-text("Export")');
  await page.waitForTimeout(1000);

  // 11. After Clicked on Export Lead, it should show error message
  await page.click('button:has-text("Export Lead")');
  const errorMsg = page.locator('text=Error');
  await expect(errorMsg).toBeVisible();

  // 12. Clicked on export Contact
  await page.click('button:has-text("Export Contact")');
});