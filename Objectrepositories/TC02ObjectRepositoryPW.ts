/**
 * TC02 Playwright Object Repository
 * 
 * This object repository contains all selectors, XPaths, and locators used in TC02.spec.ts
 * All selectors are preserved exactly as they appear in the original test case
 * 
 * Test Case: TC02 - User Access Denied Flow
 * Description: Account reassignment request denial workflow in Salesforce
 */

export const TC02PlaywrightObjectRepository = {
  // ========================================================================
  // LOGIN PAGE ELEMENTS
  // ========================================================================
  LoginPage: {
    // Basic login form elements
    username: "#username",
    password: "#password",
    loginButton: "#Login",
    
    // User credentials for different test phases
    credentials: {
      tracyBerry: {
        username: "tracy.berry@freshworks.com.uat",
        password: "Test@12345"
      },
      approver: {
        username: "udayasree.annavaram@vnd.freshworks.com.uat", 
        password: "Salesforce@0001"
      },
      finalLogin: {
        username: "tracy.berry@freshworks.com.uat",
        password: "Test@12345"
      }
    }
  },

  // ========================================================================
  // NAVIGATION AND HOME PAGE ELEMENTS
  // ========================================================================
  Navigation: {
    // Main navigation elements
    viewProfileButton: "button[name='View profile']",
    logoutLink: "link[name='Log Out']",
    accountsLink: "link[name='Accounts']",
    appLauncherButton: "button[name='App Launcher']",
    notificationsButton: "button[name='Notifications']",
    
    // App launcher search
    appSearchPlaceholder: "input[placeholder='Search apps and items...']",
    approvalRequestsOption: "option[name='Approval Requests']"
  },

  // ========================================================================
  // ACCOUNT MANAGEMENT ELEMENTS
  // ========================================================================
  AccountPage: {
    // Account selection and navigation
    consultingAccountLink: "link[name='4C CONSULTING']",
    requestReassignmentButton: "button[name='Request Reassignment']",
    
    // Account owner verification
    tracyBerryOwnerText: "//span[text()='Tracy Berry']//ancestor::span[@class='slds-truncate']"
  },

  // ========================================================================
  // REASSIGNMENT REQUEST FORM ELEMENTS
  // ========================================================================
  ReassignmentForm: {
    // Form header and elements
    requestReassignmentHeading: "heading[name='Request Reassignment']",
    searchPeoplePlaceholder: "input[placeholder='Search People...']",
    
    // User selection
    avaKimOption: "//div[@title='Ava Kim']",
    
    // Comment/reason field - exact XPath from test
    reasonField: "//div[@class='uiInput uiInputText uiInput--default uiInput--input']/input",
    
    // Form actions
    saveButton: "button[name='Save']",
    
    // Test data
    testData: {
      newOwner: "Ava Kim",
      reasonText: "wrong vertical"
    }
  },

  // ========================================================================
  // SETUP AND USER MANAGEMENT ELEMENTS
  // ========================================================================
  SetupPage: {
    // Setup navigation
    setupSearchField: "//input[@title='Search Setup']",
    nehaVermaSpan: "//span[@title='Neha Verma']",
    
    // User frame and login elements
    usersFrameSelector: 'iframe[title="Users"]',
    userFrameSelector: 'iframe[title="User: Neha Verma ~ Salesforce - Unlimited Edition"]',
    loginButtonInFrame: "button[name='Login']",
    
    // Logout verification
    logoutAsNehaLink: "link[name='Log out as Neha Verma']",
    
    // Test data
    searchUser: "Neha Verma"
  },

  // ========================================================================
  // APPROVAL AND NOTIFICATION ELEMENTS  
  // ========================================================================
  ApprovalFlow: {
    // Notification and approval elements
    accountNotificationText: "//span[contains(text(), 'Account Name: 4C CONSULTING')]",
    
    // Approval actions
    rejectButton: "button[name='Reject']",
    rejectSpanButton: "//span[text()='Reject']",
    
    // Comment field for rejection
    commentsLabel: "label[name='Comments']",
    
    // Test data
    rejectionComment: "Request denied for testing purposes."
  },

  // ========================================================================
  // ROLE-BASED SELECTORS
  // ========================================================================
  RoleSelectors: {
    // Using getByRole selectors as they appear in the test
    buttons: {
      viewProfile: { role: 'button', name: 'View profile' },
      requestReassignment: { role: 'button', name: 'Request Reassignment' },
      appLauncher: { role: 'button', name: 'App Launcher' },
      notifications: { role: 'button', name: 'Notifications' },
      save: { role: 'button', name: 'Save' },
      reject: { role: 'button', name: 'Reject' },
      login: { role: 'button', name: 'Login' }
    },
    
    links: {
      accounts: { role: 'link', name: 'Accounts' },
      logOut: { role: 'link', name: 'Log Out' },
      consultingAccount: { role: 'link', name: '4C CONSULTING' },
      logOutAsNeha: { role: 'link', name: 'Log out as Neha Verma' }
    },
    
    headings: {
      requestReassignment: { role: 'heading', name: 'Request Reassignment' }
    },
    
    options: {
      approvalRequests: { role: 'option', name: 'Approval Requests' }
    }
  },

  // ========================================================================
  // XPATH SELECTORS (PRESERVED EXACTLY)
  // ========================================================================
  XPathSelectors: {
    // User selection XPaths
    avaKimSelection: "//div[@title='Ava Kim']",
    
    // Input field XPaths  
    reasonInputField: "//div[@class='uiInput uiInputText uiInput--default uiInput--input']/input",
    
    // Setup page XPaths
    setupSearchInput: "//input[@title='Search Setup']",
    nehaVermaTitle: "//span[@title='Neha Verma']",
    
    // Notification XPaths
    accountNotification: "//span[contains(text(), 'Account Name: 4C CONSULTING')]",
    
    // Button XPaths
    rejectSpanButton: "//span[text()='Reject']",
    
    // Owner verification XPaths
    tracyBerryOwner: "//span[text()='Tracy Berry']//ancestor::span[@class='slds-truncate']"
  },

  // ========================================================================
  // LOCATOR SELECTORS (AS USED IN TEST)
  // ========================================================================
  LocatorSelectors: {
    // Basic form selectors
    username: "#username",
    password: "#password", 
    loginButton: "#Login",
    
    // Placeholder selectors
    searchPeople: "input[placeholder='Search People...']",
    searchApps: "input[placeholder='Search apps and items...']",
    
    // Label selectors
    commentsField: "label[name='Comments']"
  },

  // ========================================================================
  // TIMEOUT CONFIGURATIONS
  // ========================================================================
  Timeouts: {
    // Standard timeouts used in the test
    loginTimeout: 60000,      // 60 seconds for login operations
    standardWait: 5000,       // 5 seconds for general waits
    shortWait: 3000,          // 3 seconds for quick waits
    verificationTimeout: 60000 // 60 seconds for verification steps
  },

  // ========================================================================
  // TEST DATA AND CONSTANTS
  // ========================================================================
  TestData: {
    // User information
    users: {
      originalOwner: "Tracy Berry",
      newOwner: "Ava Kim", 
      approver: "udayasree.annavaram",
      testUser: "Neha Verma"
    },
    
    // Account information
    accounts: {
      targetAccount: "4C CONSULTING"
    },
    
    // Form data
    formInputs: {
      reassignmentReason: "wrong vertical",
      rejectionComment: "Request denied for testing purposes."
    },
    
    // URLs and navigation
    urls: {
      initialPage: "https://freshworks--uat.sandbox.my.salesforce.com/",
      setupPage: "https://freshworks--uat.sandbox.my.salesforce-setup.com/lightning/setup/SetupOneHome/home"
    }
  },

  // ========================================================================
  // IFRAME CONFIGURATIONS
  // ========================================================================
  IFrames: {
    // Frame selectors used in the test
    usersFrame: {
      selector: 'iframe[title="Users"]',
      description: "Users management iframe in Setup"
    },
    
    nehaUserFrame: {
      selector: 'iframe[title="User: Neha Verma ~ Salesforce - Unlimited Edition"]',
      description: "Specific user frame for Neha Verma"
    }
  },

  // ========================================================================
  // VERIFICATION ELEMENTS
  // ========================================================================
  VerificationElements: {
    // Success indicators
    loginSuccess: {
      selector: "button[name='View profile']",
      description: "Indicates successful login"
    },
    
    reassignmentFormVisible: {
      selector: "heading[name='Request Reassignment']", 
      description: "Confirms reassignment form is displayed"
    },
    
    nehaLoginSuccess: {
      selector: "link[name='Log out as Neha Verma']",
      description: "Confirms successful login as Neha Verma"
    },
    
    ownerUnchanged: {
      selector: "//span[text()='Tracy Berry']//ancestor::span[@class='slds-truncate']",
      description: "Verifies original owner remains unchanged"
    }
  },

  // ========================================================================
  // ACTION SEQUENCES
  // ========================================================================
  ActionSequences: {
    // Login sequence
    login: {
      steps: [
        { action: 'fill', selector: '#username', data: 'username' },
        { action: 'fill', selector: '#password', data: 'password' },
        { action: 'click', selector: '#Login' }
      ]
    },
    
    // Logout sequence  
    logout: {
      steps: [
        { action: 'click', selector: "button[name='View profile']" },
        { action: 'click', selector: "link[name='Log Out']" }
      ]
    },
    
    // Request reassignment sequence
    requestReassignment: {
      steps: [
        { action: 'click', selector: "link[name='Accounts']" },
        { action: 'click', selector: "link[name='4C CONSULTING']" },
        { action: 'click', selector: "button[name='Request Reassignment']" }
      ]
    }
  },

  // ========================================================================
  // UTILITY FUNCTIONS
  // ========================================================================
  Utils: {
    /**
     * Get role-based selector object
     * @param type - Type of element (button, link, heading, option)
     * @param name - Name attribute value
     * @returns Selector object for getByRole
     */
    getRoleSelector: (type: 'button' | 'link' | 'heading' | 'option', name: string) => {
      return { role: type, name: name };
    },

    /**
     * Get user credentials by role
     * @param userRole - Role identifier (tracy, approver, final)
     * @returns Credentials object
     */
    getCredentials: (userRole: 'tracy' | 'approver' | 'final') => {
      const credMap = {
        'tracy': TC02PlaywrightObjectRepository.LoginPage.credentials.tracyBerry,
        'approver': TC02PlaywrightObjectRepository.LoginPage.credentials.approver,
        'final': TC02PlaywrightObjectRepository.LoginPage.credentials.finalLogin
      };
      return credMap[userRole];
    },

    /**
     * Validate XPath selector format
     * @param xpath - XPath string to validate
     * @returns Validation result
     */
    validateXPath: (xpath: string) => {
      const issues: string[] = [];
      
      if (!xpath.startsWith('//')) {
        issues.push('XPath should start with //');
      }
      
      if (xpath.includes('[') && !xpath.includes(']')) {
        issues.push('XPath has unmatched brackets');
      }
      
      return {
        isValid: issues.length === 0,
        issues
      };
    }
  }
};

// ========================================================================
// EXPORT DEFAULT FOR EASY IMPORTING
// ========================================================================
export default TC02PlaywrightObjectRepository;
