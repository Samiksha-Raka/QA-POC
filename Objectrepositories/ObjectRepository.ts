/**
 * Object Repository for TC01mcp Test Script
 * Contains all locators and XPaths used in the Account Reassignment Flow
 * 
 * Note: All locators are extracted exactly as they appear in the original script
 * Do not modify XPaths or selectors without updating the corresponding test script
 */

export const ObjectRepository = {
  // ========================================================================
  // LOGIN PAGE ELEMENTS
  // ========================================================================
  LoginPage: {
    usernameInput: '#username',
    passwordInput: '#password',
    loginButton: '#Login'
  },

  // ========================================================================
  // COMMON NAVIGATION ELEMENTS
  // ========================================================================
  Navigation: {
    viewProfileButton: { role: 'button', name: 'View profile' },
    logoutLink: { role: 'link', name: 'Log Out' },
    accountsLink: { role: 'link', name: 'Accounts' },
    notificationsButton: { role: 'button', name: 'Notifications' }
  },

  // ========================================================================
  // ACCOUNT PAGE ELEMENTS
  // ========================================================================
  AccountPage: {
    // Account selection
    targetAccountLink: { role: 'link', name: '4C CONSULTING' },
    
    // Reassignment elements
    requestReassignmentButton: { role: 'button', name: 'Request Reassignment' },
    searchPeoplePlaceholder: 'Search People...',
    saveButton: { role: 'button', name: 'Save' },
    
    // User selection
    avaKimLinkText: 'a:has-text("Ava Kim")',
    
    // Reason input - XPath exactly as in original
    reasonInputXPath: '//div[@class="uiInput uiInputText uiInput--default uiInput--input"]/input'
  },

  // ========================================================================
  // SETUP PAGE ELEMENTS (For User Impersonation)
  // ========================================================================
  SetupPage: {
    quickFindPlaceholder: 'Quick Find',
    searchSetupInputXPath: '//input[@title=\'Search Setup\']',
    nehaVermaSpanXPath: '//span[@title=\'Neha Verma\']'
  },

  // ========================================================================
  // IFRAME ELEMENTS (For User Impersonation)
  // ========================================================================
  IFrames: {
    usersFrame: 'iframe[title="Users"]',
    userImpersonationFrame: 'iframe[title="User: Neha Verma ~ Salesforce - Unlimited Edition"]',
    
    // Elements within frames
    loginButtonInFrame: { role: 'button', name: 'Login' },
    logoutAsNehaVermaLink: { role: 'link', name: 'Log out as Neha Verma' }
  },

  // ========================================================================
  // APPROVAL/NOTIFICATION ELEMENTS
  // ========================================================================
  ApprovalPage: {
    // Notification selection - XPath exactly as in original
    accountNotificationXPath: '//span[contains(text(), \'Account Name: 4C CONSULTING\')]',
    
    // Approval buttons and fields
    approveButton: { role: 'button', name: 'Approve' },
    commentsLabel: 'Comments',
    
    // Comment textarea - XPath exactly as in original
    commentTextareaXPath: '//textarea[@class=\'inputTextArea cuf-messageTextArea textarea\']',
    
    // Final approval - XPath exactly as in original
    finalApproveSpanXPath: '//span[text()=\'Approve\']'
  },

  // ========================================================================
  // TEST DATA PLACEHOLDERS (Values used in locators)
  // ========================================================================
  TestDataValues: {
    accountName: '4C CONSULTING',
    targetUser: 'Ava Kim',
    impersonationUser: 'Neha Verma',
    searchPeopleText: 'Search People...',
    quickFindText: 'Quick Find'
  },

  // ========================================================================
  // XPATH COLLECTION (All XPaths in one place for easy reference)
  // ========================================================================
  XPaths: {
    reasonInput: '//div[@class="uiInput uiInputText uiInput--default uiInput--input"]/input',
    searchSetup: '//input[@title=\'Search Setup\']',
    nehaVermaSpan: '//span[@title=\'Neha Verma\']',
    accountNotification: '//span[contains(text(), \'Account Name: 4C CONSULTING\')]',
    commentTextarea: '//textarea[@class=\'inputTextArea cuf-messageTextArea textarea\']',
    finalApproveSpan: '//span[text()=\'Approve\']'
  },

  // ========================================================================
  // ROLE-BASED SELECTORS (Grouped by interaction type)
  // ========================================================================
  RoleSelectors: {
    buttons: {
      viewProfile: { role: 'button', name: 'View profile' },
      requestReassignment: { role: 'button', name: 'Request Reassignment' },
      save: { role: 'button', name: 'Save' },
      approve: { role: 'button', name: 'Approve' },
      notifications: { role: 'button', name: 'Notifications' },
      loginInFrame: { role: 'button', name: 'Login' }
    },
    
    links: {
      logout: { role: 'link', name: 'Log Out' },
      accounts: { role: 'link', name: 'Accounts' },
      targetAccount: { role: 'link', name: '4C CONSULTING' },
      logoutAsNeha: { role: 'link', name: 'Log out as Neha Verma' }
    }
  },

  // ========================================================================
  // PLACEHOLDER SELECTORS (For input fields with placeholder text)
  // ========================================================================
  PlaceholderSelectors: {
    searchPeople: 'Search People...',
    quickFind: 'Quick Find'
  },

  // ========================================================================
  // CSS SELECTORS (ID-based selectors)
  // ========================================================================
  CSSSelectors: {
    username: '#username',
    password: '#password',
    login: '#Login'
  },

  // ========================================================================
  // TEXT-BASED SELECTORS (has-text and contains-text)
  // ========================================================================
  TextSelectors: {
    avaKimLink: 'a:has-text("Ava Kim")',
    commentsLabel: 'Comments'
  },

  // ========================================================================
  // IFRAME SELECTORS (All iframe-related selectors)
  // ========================================================================
  IFrameSelectors: {
    usersIFrame: 'iframe[title="Users"]',
    userImpersonationIFrame: 'iframe[title="User: Neha Verma ~ Salesforce - Unlimited Edition"]'
  },

  // ========================================================================
  // COMPLEX XPATH EXPRESSIONS (More specific XPath patterns)
  // ========================================================================
  ComplexXPaths: {
    // UI Input with specific class structure
    uiInputField: '//div[@class="uiInput uiInputText uiInput--default uiInput--input"]/input',
    
    // Setup search input with title attribute
    setupSearchInput: '//input[@title=\'Search Setup\']',
    
    // Span with title attribute for user selection
    userTitleSpan: '//span[@title=\'Neha Verma\']',
    
    // Span containing specific account text
    accountNameSpan: '//span[contains(text(), \'Account Name: 4C CONSULTING\')]',
    
    // Textarea with specific CSS classes
    messageTextarea: '//textarea[@class=\'inputTextArea cuf-messageTextArea textarea\']',
    
    // Span with exact text match for approval
    approveTextSpan: '//span[text()=\'Approve\']'
  }
};

// ========================================================================
// LOCATOR UTILITY FUNCTIONS (Helper functions for dynamic locators)
// ========================================================================
export const LocatorUtils = {
  /**
   * Get account link by name
   * @param accountName - Name of the account
   * @returns Role-based selector object
   */
  getAccountLink: (accountName: string) => ({
    role: 'link' as const,
    name: accountName
  }),

  /**
   * Get user link with has-text selector
   * @param userName - Name of the user
   * @returns CSS selector string
   */
  getUserHasTextLink: (userName: string) => `a:has-text("${userName}")`,

  /**
   * Get span with contains text for notifications
   * @param accountName - Account name to search for
   * @returns XPath string
   */
  getAccountNotificationXPath: (accountName: string) => 
    `//span[contains(text(), 'Account Name: ${accountName}')]`,

  /**
   * Get iframe by title
   * @param title - Title of the iframe
   * @returns CSS selector string
   */
  getIFrameByTitle: (title: string) => `iframe[title="${title}"]`,

  /**
   * Get span by title attribute
   * @param title - Title attribute value
   * @returns XPath string
   */
  getSpanByTitle: (title: string) => `//span[@title='${title}']`
};

// ========================================================================
// LOCATOR VALIDATION (Ensure all locators are properly formatted)
// ========================================================================
export const LocatorValidation = {
  /**
   * Validate that all XPaths are properly formatted
   */
  validateXPaths: () => {
    const xpaths = ObjectRepository.XPaths;
    const issues: string[] = [];

    Object.entries(xpaths).forEach(([key, xpath]) => {
      if (!xpath.startsWith('//')) {
        issues.push(`${key}: XPath should start with //`);
      }
      if (xpath.includes('"') && xpath.includes("'")) {
        issues.push(`${key}: Mixed quotes in XPath may cause issues`);
      }
    });

    return {
      isValid: issues.length === 0,
      issues
    };
  },

  /**
   * Get all unique locator types used in the repository
   */
  getLocatorTypes: () => {
    return {
      css: ['#username', '#password', '#Login'],
      xpath: Object.values(ObjectRepository.XPaths),
      role: Object.values(ObjectRepository.RoleSelectors.buttons)
        .concat(Object.values(ObjectRepository.RoleSelectors.links)),
      placeholder: Object.values(ObjectRepository.PlaceholderSelectors),
      hasText: [ObjectRepository.TextSelectors.avaKimLink],
      iframe: Object.values(ObjectRepository.IFrameSelectors)
    };
  }
};

// Export default for easy importing
export default ObjectRepository;
