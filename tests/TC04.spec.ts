import { test, expect } from '@playwright/test';

test('Salesforce BDM lead to campaign workflow', async ({ page }) => {
  // Step 1: Login to Salesforce as BDM
  await page.goto('https://freshworks--uat.sandbox.lightning.force.com/lightning/r/CampaignMember/00vDG000008vHHnYAM/view');
  await page.fill('input#username', 'userbdm@freshworks.com.uat');
  await page.fill('input#password', 'Salesforce@2025');
  await page.click('input#Login');

  // Step 2: Go to Leads tab
  await page.click('a[title="Leads"]');
  await page.waitForTimeout(1000);

  // Step 3: Select any lead from the list
  //  await page.locator('table tr:first-child a').click();

  await page.locator("//a[ @title='August 2025']").click();
  await page.locator("//a[@id='flexipage_tab__item']").click();
  // Step 4: Go to Campaign History or Campaigns related list
  await page.locator('span:has-text("Campaign History")').click();

  await page.waitForTimeout(1000);
  // Step 5: Click Add to Campaign
  await page.locator("//div[@title='Add to Campaign']").nth(1).click();

  // Step 7: Select an existing campaign

  await page.locator("//input[@title='Search Campaigns']").click();
  await page.locator("//div[@title='Widgets Webinar (Sample)']").click();

  // Step 8: Set Campaign Member Status and Save
  await page.locator("//button[text()='Next']").click();



  // Step 9: Handle duplicate alert
  if (await page.isVisible('div.duplicate-alert')) {
    expect(await page.textContent('div.duplicate-alert')).toContain('already linked');
    await page.locator('button:has-text("OK")').click();
  }
  await page.pause();
  // Step 10: Update Campaign Member Status and Save
//  await page.locator("(//span[text()='Save'])").nth(1).click();
await page.locator("//h2[text()='New Campaign Member']//following::button/span[text()='Save']").click();

  ///2  

  await page.click('a[title="Leads"]');
  await page.waitForTimeout(1000);
  // await page.pause();

  await page.locator('//a[@title="August 2025"]').first().click();
  await page.locator("//a[@id='flexipage_tab__item']").click();

  await page.locator('span:has-text("Campaign History")').click();

  await page.waitForTimeout(1000);

  await page.locator("//div[@title='Add to Campaign']").nth(1).click();

  await page.locator("//input[@title='Search Campaigns']").click();
  await page.locator("//div[@title='Widgets Webinar (Sample)']").click();
  await page.locator("//button[text()='Next']").click();
  await page.waitForTimeout(5000);
  await page.evaluate(() => window.scrollBy(0, 500)); // Scrolls down 
  await page.locator("(//span[text()='Save'])").nth(1).click();

  const errorLink = page.locator('//a[@class="errorsListLink"]');
  await expect(errorLink).toHaveText('Already a campaign member.');

  await page.locator("(//span[text()='Cancel'])").nth(1).click();


  // Step 11: Go to Campaigns tab
  await page.click('a[title="Campaigns"]');


  // Step 12: Open List Views or campaign detail pages and verify campaigns span multiple locations
  await page.click('button:has-text("List View")');
  await page.locator("//span[text()='Widgets Webinar (Sample)']").click();

  await page.waitForTimeout(5000);

 await page.locator("//tr[contains(., 'Lead') and contains(., 'Sent')]//a[@title='August 2025']").click();
//  await page.locator('//a[@title="August 2025"]').first().click();
  const status = page.locator("//span[@class='test-id__field-value slds-form-element__static slds-grow ']//span[text()='Sent']");
  await expect(status).toHaveText('Sent');



});