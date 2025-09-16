/**
 * TC03 Object Repository - TAM Addition/Modification Request Flow
 * 
 * This object repository contains all selectors, XPaths, and locators extracted from TC03.spec.ts
 * All selectors are preserved exactly as they appear in the original test script
 * 
 * Test Case: TC03 - TAM Addition/Modification Request Flow
 * Description: Complete workflow for submitting, approving, and verifying TAM modification requests in Salesforce
 */

export const TC03ObjectRepository = {
  // ========================================================================
  // TEST CONFIGURATION AND CONSTANTS
  // ========================================================================
  TestConfiguration: {
    // User credentials for different test phases
    credentials: {
      standardUser: {
        username: 'tracy.berry@freshworks.com.uat',
        password: 'Test@12345'
      },
      crmOpUser: {
        username: 'udayasree.annavaram@vnd.freshworks.com.uat',
        password: 'Salesforce@0001'
      }
    },
    
    // Test data
    testData: {
      accountName: 'Pr2',
      timeout: 300000 // 5 minutes
    },
    
    // URLs
    urls: {
      salesforceLogin: 'https://freshworks--uat.sandbox.my.salesforce.com/'
    }
  },

  // ========================================================================
  // LOGIN PAGE ELEMENTS
  // ========================================================================
  LoginPage: {
    // Basic login form elements
    username: '#username',
    password: '#password',
    loginButton: '#Login'
  },

  // ========================================================================
  // NAVIGATION AND HOME PAGE ELEMENTS
  // ========================================================================
  Navigation: {
    // Profile and navigation elements
    viewProfileButton: "button[name='View profile']",
    accountsLink: "link[name='Accounts']",
    photoContainer: "//span[@class='photoContainer forceSocialPhoto']",
    logoutLink: "link[name='Log Out']"
  },

  // ========================================================================
  // ACCOUNT CREATION AND MANAGEMENT ELEMENTS
  // ========================================================================
  AccountManagement: {
    // Account creation elements
    newAccountButton: "//li[@class='slds-button slds-button--neutral slds-button_neutral']//a/div[text()='New']",
    nextButton: "button[name='Next']",
    accountNameInput: "//input[@name='Name']",
    accountNameInputAlternate: 'input[name="Name"]',
    saveButton: "//h2[@class='header slds-modal__title slds-hyphenate slds-text-heading_medium']//following::button[text()='Save']",
    
    // Account actions
    showMoreActionsButton: "button[name='Show more actions']",
    tamRequestMenuItem: "menuitem[name='Submit TAM Addition/Modification Request']"
  },

  // ========================================================================
  // TAM REQUEST FORM ELEMENTS
  // ========================================================================
  TAMRequestForm: {
    // Form header
    formHeading: "heading[name='Submit TAM Addition/Modification Request']",
    
    // Text input fields with XPath selectors (preserved exactly)
    tamAccountNameInput: "//span[text()='TAM Account Name']/ancestor::div[contains(@class, 'slds-form-element')]//input",
    tamWebsiteInput: "//span[text()='TAM Website']/ancestor::div[contains(@class, 'slds-form-element')]//input",
    tamStateInput: "//span[text()='TAM State']/ancestor::div[contains(@class, 'slds-form-element')]//input",
    tamCompanySizeInput: "//span[text()='TAM Company Size']/ancestor::div[contains(@class, 'slds-form-element')]//input",
    tamCityInput: "//span[text()='TAM City']/ancestor::div[contains(@class, 'slds-form-element')]//input",
    tamZipcodeInput: "//span[text()='TAM Zipcode']/ancestor::div[contains(@class, 'slds-form-element')]//input",
    tamCommentsTextarea: "//span[text()='TAM comments']/ancestor::div[contains(@class, 'slds-form-element')]//textarea",
    
    // Dropdown fields with XPath selectors (preserved exactly)
    tamCountryDropdown: "//span[text()='TAM Country']/ancestor::div[contains(@class, 'uiInput--select')]//a",
    tamIndustryDropdown: "//span[text()='TAM Industry']/ancestor::div[contains(@class, 'uiInput--select')]//a",
    
    // Alternative dropdown selectors using nth() (preserved exactly)
    tamEnrichedCompanySizeRangeDropdown: "a:text('--None--')",
    tamEnrichedCompanySizeRangeDropdownNth: "a:text('--None--'):nth(1)",
    tamSourceOfChangeDropdown: "a:text('--None--'):nth(0)",
    
    // Form action button
    saveButton: "button[name='Save']",
    
    // Test data for form fields
    testData: {
      website: 'https://www.globaltech.com',
      state: 'California',
      companySize: '5500',
      city: 'San Francisco',
      zipcode: '94105',
      comments: 'Initial approval request for a new strategic account.'
    }
  },

  // ========================================================================
  // DROPDOWN OPTIONS (PRESERVED EXACTLY FROM SCRIPT)
  // ========================================================================
  DropdownOptions: {
    // Country dropdown options
    country: {
      unitedStates: "div.select-options li > a[title='United States']"
    },
    
    // Industry dropdown options
    industry: {
      financialServices: "//a[@role='option' and @title='Financial Services']"
    },
    
    // Enriched Company Size Range options
    enrichedCompanySize: {
      banks: "//a[text()='Banks']"
    },
    
    // Source of Change options
    sourceOfChange: {
      clay: "//a[@title='Clay']"
    }
  },

  // ========================================================================
  // ACCOUNT SEARCH AND NAVIGATION ELEMENTS
  // ========================================================================
  AccountSearch: {
    // Search functionality
    searchButton: 'button.slds-button.slds-button_neutral.search-button',
    searchInput: 'lightning-input input.slds-input[type="search"][placeholder="Search..."]',
    
    // Account link (dynamic based on account name)
    accountLink: "//a[text()='Pr2']", // Specific to test data, but preserved exactly
    
    // Tab navigation
    relatedTab: '(//li[@title="Details"]/following-sibling::li[@title="Related"]//a[@data-label="Related"])[1]',
    
    // Account Field History section
    accountFieldHistorySpan: "//span[@title='Account Field History Trackings']"
  },

  // ========================================================================
  // VERIFICATION ELEMENTS (PRESERVED EXACTLY FROM SCRIPT)
  // ========================================================================
  VerificationElements: {
    // TAM State verification - complex XPath preserved exactly
    tamStateSecondValue: "(//th[@data-label='Field Name']//span[text()='TAM State']/ancestor::tr//td[@data-label='New Value']//span[@title])[2]",
    
    // Field verification elements (preserved exactly as in script)
    tamStateVerification: "(//div[@class='slds-truncate']//following::span[@title='California'])[2]",
    tamCompanySizeVerification: "//div[@class='slds-truncate']//span[@title='5500']",
    tamCityVerification: "(//div[@class='slds-truncate']//span[@title='San Francisco'])[2]",
    tamZipcodeVerification: "//div[@class='slds-truncate']//span[@title='94105']",
    tamCountryVerification: "(//div[@class='slds-truncate']//span[@title='United States'])[2]",
    tamSourceOfChangeVerification: "//div[@class='slds-truncate']//span[@title='Clay']",
    
    // Expected values for verification
    expectedValues: {
      state: 'California',
      companySize: '5500',
      city: 'San Francisco',
      zipcode: '94105',
      country: 'United States',
      sourceOfChange: 'Clay'
    }
  },

  // ========================================================================
  // ROLE-BASED SELECTORS (FOR GETBYROLE USAGE)
  // ========================================================================
  RoleSelectors: {
    buttons: {
      viewProfile: { role: 'button', name: 'View profile' },
      next: { role: 'button', name: 'Next' },
      showMoreActions: { role: 'button', name: 'Show more actions' },
      save: { role: 'button', name: 'Save' }
    },
    
    links: {
      accounts: { role: 'link', name: 'Accounts' },
      logOut: { role: 'link', name: 'Log Out' }
    },
    
    headings: {
      tamRequest: { role: 'heading', name: 'Submit TAM Addition/Modification Request' }
    },
    
    menuitems: {
      tamRequest: { role: 'menuitem', name: 'Submit TAM Addition/Modification Request' }
    }
  },

  // ========================================================================
  // TIMEOUT AND WAIT CONFIGURATIONS
  // ========================================================================
  Timeouts: {
    // Timeouts used in the script
    testTimeout: 300000,        // 5 minutes - overall test timeout
    loginTimeout: 60000,        // 60 seconds - for login verification
    standardWait: 5000,         // 5 seconds - general waits
    shortWait: 3000,            // 3 seconds - short waits
    formWait: 5000              // 5 seconds - form submission wait
  },

  // ========================================================================
  // JAVASCRIPT ACTIONS AND UTILITIES
  // ========================================================================
  JavaScriptActions: {
    // Scroll to bottom function (as used in script)
    scrollToBottom: `
      window.scrollTo(0, document.body.scrollHeight);
    `
  },

  // ========================================================================
  // TEST FLOW SEQUENCES
  // ========================================================================
  TestFlowSequences: {
    // Login sequence for standard user
    standardUserLogin: {
      steps: [
        { action: 'fill', selector: '#username', data: 'standardUser.username' },
        { action: 'fill', selector: '#password', data: 'standardUser.password' },
        { action: 'click', selector: '#Login' }
      ]
    },
    
    // Login sequence for CRM OP user
    crmOpUserLogin: {
      steps: [
        { action: 'fill', selector: '#username', data: 'crmOpUser.username' },
        { action: 'fill', selector: '#password', data: 'crmOpUser.password' },
        { action: 'click', selector: '#Login' }
      ]
    },
    
    // Account creation sequence
    accountCreation: {
      steps: [
        { action: 'click', selector: "link[name='Accounts']" },
        { action: 'click', selector: "//li[@class='slds-button slds-button--neutral slds-button_neutral']//a/div[text()='New']" },
        { action: 'click', selector: "button[name='Next']" },
        { action: 'fill', selector: "//input[@name='Name']", data: 'accountName' },
        { action: 'scroll', script: 'scrollToBottom' },
        { action: 'click', selector: "//h2[@class='header slds-modal__title slds-hyphenate slds-text-heading_medium']//following::button[text()='Save']" }
      ]
    },
    
    // TAM form submission sequence
    tamFormSubmission: {
      textFields: [
        { selector: "//span[text()='TAM Website']/ancestor::div[contains(@class, 'slds-form-element')]//input", value: 'https://www.globaltech.com' },
        { selector: "//span[text()='TAM State']/ancestor::div[contains(@class, 'slds-form-element')]//input", value: 'California' },
        { selector: "//span[text()='TAM Company Size']/ancestor::div[contains(@class, 'slds-form-element')]//input", value: '5500' },
        { selector: "//span[text()='TAM City']/ancestor::div[contains(@class, 'slds-form-element')]//input", value: 'San Francisco' },
        { selector: "//span[text()='TAM Zipcode']/ancestor::div[contains(@class, 'slds-form-element')]//input", value: '94105' },
        { selector: "//span[text()='TAM comments']/ancestor::div[contains(@class, 'slds-form-element')]//textarea", value: 'Initial approval request for a new strategic account.' }
      ],
      
      dropdownFields: [
        { 
          trigger: "//span[text()='TAM Country']/ancestor::div[contains(@class, 'uiInput--select')]//a",
          option: "div.select-options li > a[title='United States']"
        },
        {
          trigger: "//span[text()='TAM Industry']/ancestor::div[contains(@class, 'uiInput--select')]//a",
          option: "//a[@role='option' and @title='Financial Services']"
        },
        {
          trigger: "a:text('--None--'):nth(1)",
          option: "//a[text()='Banks']"
        },
        {
          trigger: "a:text('--None--'):nth(0)",
          option: "//a[@title='Clay']"
        }
      ]
    },
    
    // Logout sequence
    logout: {
      steps: [
        { action: 'click', selector: "//span[@class='photoContainer forceSocialPhoto']" },
        { action: 'click', selector: "link[name='Log Out']" }
      ]
    }
  },

  // ========================================================================
  // UTILITY FUNCTIONS
  // ========================================================================
  Utils: {
    /**
     * Get credentials by user type
     * @param userType - Type of user ('standard' or 'crmOp')
     * @returns Credentials object
     */
    getCredentials: (userType: 'standard' | 'crmOp') => {
      const credMap = {
        'standard': TC03ObjectRepository.TestConfiguration.credentials.standardUser,
        'crmOp': TC03ObjectRepository.TestConfiguration.credentials.crmOpUser
      };
      return credMap[userType];
    },

    /**
     * Get role-based selector object
     * @param type - Type of element (button, link, heading, menuitem)
     * @param name - Name attribute value
     * @returns Selector object for getByRole
     */
    getRoleSelector: (type: 'button' | 'link' | 'heading' | 'menuitem', name: string) => {
      return { role: type, name: name };
    },

    /**
     * Validate XPath selector format
     * @param xpath - XPath string to validate
     * @returns Validation result
     */
    validateXPath: (xpath: string) => {
      const issues: string[] = [];
      
      if (!xpath.startsWith('//') && !xpath.startsWith('(//')) {
        issues.push('XPath should start with // or (//');
      }
      
      if (xpath.includes('[') && !xpath.includes(']')) {
        issues.push('XPath has unmatched brackets');
      }
      
      return {
        isValid: issues.length === 0,
        issues
      };
    },

    /**
     * Get dynamic account link selector
     * @param accountName - Name of the account
     * @returns XPath selector for the account link
     */
    getAccountLinkSelector: (accountName: string) => {
      return `//a[text()='${accountName}']`;
    },

    /**
     * Get dynamic verification selector for field values
     * @param fieldValue - Value to verify
     * @param index - Index if multiple elements (optional)
     * @returns XPath selector for verification
     */
    getVerificationSelector: (fieldValue: string, index?: number) => {
      const baseSelector = `//div[@class='slds-truncate']//span[@title='${fieldValue}']`;
      return index ? `(${baseSelector})[${index}]` : baseSelector;
    }
  },

  // ========================================================================
  // COMPLEX XPATH PATTERNS (PRESERVED EXACTLY)
  // ========================================================================
  ComplexXPathPatterns: {
    // Complex selectors that follow specific patterns in the script
    
    // Pattern for form field inputs based on label text
    formFieldByLabel: (labelText: string) => 
      `//span[text()='${labelText}']/ancestor::div[contains(@class, 'slds-form-element')]//input`,
    
    // Pattern for dropdown fields based on label text
    dropdownByLabel: (labelText: string) => 
      `//span[text()='${labelText}']/ancestor::div[contains(@class, 'uiInput--select')]//a`,
    
    // Pattern for textarea fields based on label text
    textareaByLabel: (labelText: string) => 
      `//span[text()='${labelText}']/ancestor::div[contains(@class, 'slds-form-element')]//textarea`,
    
    // Pattern for verification elements with title attribute
    verificationByTitle: (title: string, index?: number) => {
      const basePattern = `//div[@class='slds-truncate']//span[@title='${title}']`;
      return index ? `(${basePattern})[${index}]` : basePattern;
    },
    
    // Pattern for field history tracking
    fieldHistoryPattern: (fieldName: string, valueIndex: number) => 
      `(//th[@data-label='Field Name']//span[text()='${fieldName}']/ancestor::tr//td[@data-label='New Value']//span[@title])[${valueIndex}]`
  },

  // ========================================================================
  // TEST DATA CONSTANTS
  // ========================================================================
  TestDataConstants: {
    // All test data values used in the script
    accountName: 'Pr2',
    tamWebsite: 'https://www.globaltech.com',
    tamState: 'California',
    tamCompanySize: '5500',
    tamCity: 'San Francisco',
    tamZipcode: '94105',
    tamComments: 'Initial approval request for a new strategic account.',
    tamCountry: 'United States',
    tamIndustry: 'Financial Services',
    tamEnrichedCompanySize: 'Banks',
    tamSourceOfChange: 'Clay'
  }
};

// ========================================================================
// EXPORT DEFAULT FOR EASY IMPORTING
// ========================================================================
export default TC03ObjectRepository;
