# Manual Test Case: Lead Conversion Workflow

## Test Case ID: TC_LeadConversion_001
## Test Case Title: Complete Lead Creation and Conversion Process in Salesforce

### Test Objective:
Verify that a user can successfully log into Salesforce, create a new lead, and convert it to an opportunity through the complete workflow.

### Prerequisites:
- Valid Salesforce UAT credentials
- Chrome browser installed
- Access to Freshworks Salesforce sandbox environment

### Test Data:
- **URL**: https://freshworks--uat.sandbox.my.salesforce.com/
- **Username**: tracy.berry@freshworks.com.uat
- **Password**: Test@12345
- **Lead Last Name**: Demo_01
- **Company**: JG

---

## Test Steps:

### Phase 1: Login to Salesforce
**Step 1:** Open Chrome browser
- **Action**: Launch Chrome browser
- **Expected Result**: Chrome browser opens successfully

**Step 2:** Navigate to Salesforce login page
- **Action**: Type "https://freshworks--uat.sandbox.my.salesforce.com/" in the address bar
- **Expected Result**: URL is entered in the address bar

**Step 3:** Press Enter to navigate
- **Action**: Press Enter key to navigate to the URL
- **Expected Result**: Salesforce login page loads

**Step 4:** Enter username
- **Action**: Type "tracy.berry@freshworks.com.uat" in the username field
- **Expected Result**: Username is entered correctly

**Step 5:** Enter password
- **Action**: Type "Test@12345" in the password field
- **Expected Result**: Password is entered (masked with asterisks)

**Step 6:** Login to system
- **Action**: Click "Log In to Sandbox" button
- **Expected Result**: User is successfully logged into Salesforce home page

### Phase 2: Create New Lead
**Step 7:** Navigate to Leads section
- **Action**: Click on "Leads" navigation button
- **Expected Result**: Leads section is opened

**Step 8:** Create new lead
- **Action**: Click "New" button
- **Expected Result**: New lead creation form opens

**Step 9:** Select salutation (Optional)
- **Action**: Click on "Salutation" dropdown
- **Expected Result**: Salutation options are displayed

**Step 10:** Enter last name
- **Action**: Type "Demo_01" in the "Last Name" field (required field marked with *)
- **Expected Result**: Last name is entered successfully

**Step 11:** Scroll down to company field
- **Action**: Scroll down on the form to access company field
- **Expected Result**: Company field becomes visible

**Step 12:** Enter company name
- **Action**: Type "JG" in the "Company" field (required field marked with *)
- **Expected Result**: Company name is entered successfully

**Step 13:** Save the lead
- **Action**: Click "Save" button
- **Expected Result**: Lead is created successfully and user is redirected to lead detail page

### Phase 3: Convert Lead to Opportunity
**Step 14:** Navigate to recently created lead
- **Action**: Click on "Demo_01" lead from the leads list view
- **Expected Result**: Lead detail page opens for Demo_01

**Step 15:** Initiate lead conversion
- **Action**: Click "Convert" button on the lead detail page
- **Expected Result**: Lead conversion dialog/modal opens

**Step 16:** Complete lead conversion
- **Action**: Click "Convert" button in the conversion modal
- **Expected Result**: Lead is successfully converted to opportunity and related records are created

---

## Expected Final Result:
- Lead "Demo_01" is successfully created
- Lead is converted to an opportunity
- Associated account and contact records are created
- User receives confirmation of successful conversion

## Test Environment:
- **Browser**: Chrome
- **Environment**: Freshworks UAT Sandbox
- **Salesforce Org**: freshworks--uat.sandbox.my.salesforce.com

## Notes:
- Ensure stable internet connection throughout the test
- If any step fails, capture screenshot for debugging
- Verify that all required fields are filled before saving
- Check that the lead appears in "Recently Viewed" after creation
