// ===============================================================================
// TC03 Object Repository - Extracted from TC03uipath.xaml
// ===============================================================================
// Description: Object Repository containing all XPaths and selectors for TC03 UiPath workflow
// Source File: TC03uipath.xaml
// Workflow Phases: 8 phases covering complete TAM Addition/Modification request
// ScopeGuids: All original UiPath ScopeGuids preserved as comments
// 
// Note: This file contains the selectors and identifiers that would typically
// be found in the ActivityAction bodies of the UiPath XAML workflow
// ===============================================================================

export class TC03ORxaml {
  
  // ===============================================================================
  // PHASE 1: TRACY BERRY LOGIN - FIRST USER AUTHENTICATION
  // ScopeGuid: 2692e933-aae5-4fb5-9fab-ad55d93b255b
  // Application: Chrome jBuzz(2) - Tracy Berry Login
  // ===============================================================================
  static readonly Phase1_TracyBerryLogin = {
    // Application Card Properties
    scopeGuid: "2692e933-aae5-4fb5-9fab-ad55d93b255b",
    displayName: "Chrome jBuzz(2) - Tracy Berry Login",
    attachMode: "ByInstance",
    healingAgentBehavior: "Job",
    interactionMode: "DebuggerApi",
    version: "V2",
    
    // Login Form Selectors
    usernameField: "//input[@id='username' or @name='username' or @type='email']",
    passwordField: "//input[@id='password' or @name='password' or @type='password']",
    loginButton: "//input[@type='submit' and @value='Log In'] | //button[contains(text(),'Log In')] | //button[@id='Login']",
    rememberMeCheckbox: "//input[@type='checkbox' and (@id='rememberUn' or contains(@name,'remember'))]",
    
    // MFA/Security Elements
    verificationCodeField: "//input[@id='emc' or contains(@placeholder,'verification code')]",
    verifyButton: "//input[@value='Verify' or @id='save'] | //button[contains(text(),'Verify')]",
    trustBrowserCheckbox: "//input[@id='rememberBrowser']",
    
    // Application Elements
    jBuzzTitle: "//title[contains(text(),'jBuzz')]",
    applicationHeader: "//h1[contains(text(),'jBuzz')] | //*[@class='appName' and contains(text(),'jBuzz')]",
    userProfile: "//*[@class='profileTrigger'] | //button[contains(@class,'profile')]",
    
    // Error and Success Messages
    errorMessage: "//*[@class='loginError'] | //*[contains(@class,'error') and contains(text(),'Invalid')]",
    successIndicator: "//*[@class='oneHeader'] | //*[contains(@class,'success')]",
    
    // Loading and Wait Elements
    loadingSpinner: "//*[@class='slds-spinner'] | //*[contains(@class,'loading')]",
    pageReadyIndicator: "//body[contains(@class,'loaded')] | //*[@data-aura-rendered-by]"
  };

  // ===============================================================================
  // PHASE 2: SEND TAM REQUEST - ACCOUNT NAVIGATION AND REQUEST SUBMISSION
  // ScopeGuid: 23fc0383-bebb-4ae3-a0e9-2c5e6b0b59aa
  // Application: Chrome Test Account_005 Account Salesforce - Send Request
  // ===============================================================================
  static readonly Phase2_SendTAMRequest = {
    // Application Card Properties
    scopeGuid: "23fc0383-bebb-4ae3-a0e9-2c5e6b0b59aa",
    displayName: "Chrome Test Account_005 Account Salesforce - Send Request",
    attachMode: "ByInstance",
    healingAgentBehavior: "Job",
    interactionMode: "DebuggerApi",
    version: "V2",
    
    // Navigation Elements
    accountsTab: "//a[@title='Accounts' or contains(@href,'Account')] | //span[text()='Accounts']",
    searchBox: "//input[@placeholder='Search Accounts...' or contains(@placeholder,'Search')]",
    searchButton: "//button[@type='submit' or @title='Search'] | //*[contains(@class,'search-button')]",
    
    // Account Selection
    testAccount005: "//a[contains(text(),'Test Account_005')] | //*[@title='Test Account_005']",
    accountDetailHeader: "//h1[contains(text(),'Test Account_005')] | //*[@class='recordTitle']",
    accountId: "//*[@data-target-selection-name='sfdc:RecordField.Account.Id']",
    
    // TAM Request Form Elements
    tamRequestButton: "//button[contains(text(),'Submit TAM Addition/Modification Request')] | //*[@title='Submit TAM Addition/Modification Request']",
    tamRequestModal: "//*[@class='modal-container'] | //*[contains(@class,'uiModal')]",
    tamRequestForm: "//form[contains(@class,'tam-request')] | //*[@data-form-type='tam-request']",
    
    // Form Fields
    tamAccountName: "//input[@name='tamAccountName' or @label='TAM Account Name'] | //input[contains(@placeholder,'Account Name')]",
    tamWebsite: "//input[@name='tamWebsite' or @label='TAM Website'] | //input[contains(@placeholder,'Website')]",
    tamState: "//input[@name='tamState' or @label='TAM State'] | //select[@name='tamState']",
    tamCompanySize: "//input[@name='tamCompanySize' or @label='TAM Company Size'] | //select[@name='tamCompanySize']",
    tamCity: "//input[@name='tamCity' or @label='TAM City'] | //input[contains(@placeholder,'City')]",
    tamZipcode: "//input[@name='tamZipcode' or @label='TAM Zipcode'] | //input[contains(@placeholder,'Zip')]",
    tamCountry: "//select[@name='tamCountry' or @label='TAM Country'] | //div[contains(@class,'country-dropdown')]",
    tamIndustry: "//select[@name='tamIndustry' or @label='TAM Industry'] | //div[contains(@class,'industry-dropdown')]",
    tamEnrichedCompanySize: "//select[@name='tamEnrichedCompanySize' or @label='TAM Enriched Company Size Range'] | //div[contains(@class,'company-size-dropdown')]",
    tamSourceOfChange: "//select[@name='tamSourceOfChange' or @label='TAM Source of Change'] | //div[contains(@class,'source-change-dropdown')]",
    tamComments: "//textarea[@name='tamComments' or @label='TAM Comments'] | //textarea[contains(@placeholder,'Comments')]",
    
    // Form Actions
    saveButton: "//button[contains(text(),'Save')] | //input[@value='Save' and @type='submit']",
    submitButton: "//button[contains(text(),'Submit')] | //input[@value='Submit' and @type='submit']",
    cancelButton: "//button[contains(text(),'Cancel')] | //a[contains(text(),'Cancel')]",
    
    // Success and Error Messages
    successMessage: "//*[contains(@class,'success') and contains(text(),'submitted')] | //*[@class='slds-notify--toast slds-theme--success']",
    errorMessage: "//*[contains(@class,'error')] | //*[@class='slds-notify--toast slds-theme--error']",
    validationError: "//*[@class='slds-form-element__help'] | //*[contains(@class,'field-error')]",
    
    // Loading States
    formLoader: "//*[@class='slds-spinner'] | //*[contains(@class,'loading')]",
    submitLoader: "//button[contains(@class,'loading')] | //*[@class='slds-button--brand slds-is-loading']"
  };

  // ===============================================================================
  // PHASE 3: CRM OPERATIONS LOGIN - SECOND USER AUTHENTICATION
  // ScopeGuid: 5f30a9ee-680f-43a5-9997-2c0ee8068453
  // Application: Chrome Login Salesforce(1) - CRM Operations Login
  // ===============================================================================
  static readonly Phase3_CRMOperationsLogin = {
    // Application Card Properties
    scopeGuid: "5f30a9ee-680f-43a5-9997-2c0ee8068453",
    displayName: "Chrome Login Salesforce(1) - CRM Operations Login",
    attachMode: "ByInstance",
    healingAgentBehavior: "Job",
    interactionMode: "DebuggerApi",
    version: "V2",
    
    // User Profile and Logout
    currentUserProfile: "//*[@class='profileTrigger'] | //button[contains(@class,'profile')]",
    userDropdown: "//*[@class='profile-card'] | //*[contains(@class,'user-menu')]",
    logoutOption: "//a[contains(text(),'Log Out')] | //button[contains(text(),'Logout')]",
    logoutConfirmation: "//button[contains(text(),'Yes')] | //a[@title='Logout']",
    
    // Login Form Elements (CRM Operations)
    salesforceLoginForm: "//form[@name='login'] | //*[@id='login_form']",
    crmUsernameField: "//input[@id='username' or @name='username' or @type='email']",
    crmPasswordField: "//input[@id='password' or @name='password' or @type='password']",
    crmLoginButton: "//input[@type='submit' and @value='Log In'] | //button[contains(text(),'Log In')]",
    
    // MFA for CRM Operations
    crmVerificationField: "//input[@id='emc' or contains(@placeholder,'verification code')]",
    crmVerifyButton: "//input[@value='Verify'] | //button[contains(text(),'Verify')]",
    crmTrustBrowser: "//input[@id='rememberBrowser']",
    
    // Success Indicators
    salesforceHome: "//title[contains(text(),'Home | Salesforce')] | //*[@class='oneHeader']",
    crmDashboard: "//*[@class='dashboard'] | //*[contains(@class,'home-container')]",
    approvalQueue: "//a[contains(text(),'Approvals')] | //*[@title='Approval Requests']",
    
    // Error Handling
    loginError: "//*[@class='loginError'] | //*[contains(@class,'error')]",
    sessionExpired: "//*[contains(text(),'session has expired')] | //*[@class='sessionTimeout']"
  };

  // ===============================================================================
  // PHASE 4: TAM APPROVE REQUEST - APPROVAL PROCESS
  // ScopeGuid: 393a80e9-9c74-4741-bbeb-27b416c5dac8
  // Application: Chrome Home Salesforce(1) - TAM Approve Request
  // ===============================================================================
  static readonly Phase4_TAMApproveRequest = {
    // Application Card Properties
    scopeGuid: "393a80e9-9c74-4741-bbeb-27b416c5dac8",
    displayName: "Chrome Home Salesforce(1) - TAM Approve Request",
    attachMode: "ByInstance",
    healingAgentBehavior: "Job",
    interactionMode: "DebuggerApi",
    version: "V2",
    
    // Navigation to Approvals
    appLauncher: "//button[@class='slds-button slds-icon-waffle_container'] | //*[@title='App Launcher']",
    approvalProcesses: "//a[contains(text(),'Approval Processes')] | //*[@title='Approval Processes']",
    pendingApprovals: "//a[contains(text(),'Items to Approve')] | //*[@title='Items to Approve']",
    myApprovals: "//a[contains(text(),'My Approvals')] | //*[contains(@href,'approval')]",
    
    // Approval Queue
    approvalsList: "//*[@class='listRelatedObject'] | //table[contains(@class,'approvals')]",
    tamApprovalRow: "//tr[contains(.,'TAM Addition/Modification')] | //*[contains(text(),'TAM') and contains(text(),'Request')]",
    approvalLink: "//a[contains(@href,'ProcessInstance')] | //*[@data-recordid]",
    
    // Approval Details
    approvalDetailPage: "//*[@class='processInstanceDetailPage'] | //*[contains(@class,'approval-detail')]",
    requestDetails: "//*[@class='detailList'] | //*[contains(@class,'record-details')]",
    submitterInfo: "//*[contains(text(),'Submitted by')] | //*[@class='submitter']",
    requestType: "//*[contains(text(),'TAM Addition/Modification')] | //*[@class='request-type']",
    
    // Approval Actions
    approveButton: "//input[@value='Approve'] | //button[contains(text(),'Approve')]",
    rejectButton: "//input[@value='Reject'] | //button[contains(text(),'Reject')]",
    reassignButton: "//input[@value='Reassign'] | //button[contains(text(),'Reassign')]",
    
    // Comments Section
    approvalComments: "//textarea[@name='comments'] | //textarea[contains(@placeholder,'Comments')]",
    commentsLabel: "//label[contains(text(),'Comments')] | //*[@for='comments']",
    commentsRequired: "//*[@class='requiredInput'] | //*[contains(@class,'required')]",
    
    // Approval Confirmation
    confirmApproval: "//input[@value='Submit'] | //button[contains(text(),'Submit')]",
    approvalSuccess: "//*[contains(@class,'confirmMessage')] | //*[contains(text(),'approved successfully')]",
    approvalError: "//*[contains(@class,'errorMessage')] | //*[contains(text(),'error')]",
    
    // Status Updates
    statusField: "//*[@class='status'] | //*[contains(@class,'approval-status')]",
    approvedStatus: "//*[contains(text(),'Approved')] | //*[@class='approved']",
    lastModified: "//*[contains(text(),'Last Modified')] | //*[@class='lastModified']"
  };

  // ===============================================================================
  // PHASE 5: TRACY BERRY SECOND LOGIN - FINAL USER AUTHENTICATION
  // ScopeGuid: dc55eda2-c22f-4cab-ac38-6a1500bf5311
  // Application: Chrome Login Salesforce - Tracy Berry Second Login
  // ===============================================================================
  static readonly Phase5_TracyBerrySecondLogin = {
    // Application Card Properties
    scopeGuid: "dc55eda2-c22f-4cab-ac38-6a1500bf5311",
    displayName: "Chrome Login Salesforce - Tracy Berry Second Login",
    attachMode: "ByInstance",
    healingAgentBehavior: "Job",
    interactionMode: "DebuggerApi",
    version: "V2",
    
    // Logout Current User
    crmUserMenu: "//*[@class='profileTrigger'] | //button[contains(@class,'profile')]",
    crmLogoutLink: "//a[contains(text(),'Log Out')] | //button[contains(text(),'Logout')]",
    logoutConfirm: "//button[contains(text(),'Log Out')] | //*[@title='Logout']",
    
    // Tracy Berry Re-login
    tracyLoginForm: "//form[@name='login'] | //*[@id='login_form']",
    tracyUsernameField: "//input[@id='username' or @name='username']",
    tracyPasswordField: "//input[@id='password' or @name='password']",
    tracyLoginButton: "//input[@type='submit' and @value='Log In'] | //button[contains(text(),'Log In')]",
    
    // MFA Re-authentication
    tracyMFAField: "//input[@id='emc' or contains(@placeholder,'verification')]",
    tracyVerifyButton: "//input[@value='Verify'] | //button[contains(text(),'Verify')]",
    tracyTrustDevice: "//input[@id='rememberBrowser']",
    
    // Successful Re-login
    tracyProfile: "//*[@class='profileTrigger'] | //button[contains(@class,'profile')]",
    salesforceHomeSecond: "//title[contains(text(),'Salesforce')] | //*[@class='oneHeader']",
    reloginSuccess: "//*[@class='oneHeader'] | //*[contains(@class,'nav-container')]",
    
    // Account Access Verification
    accountsTabVerify: "//a[@title='Accounts'] | //span[text()='Accounts']",
    accountAccessible: "//*[contains(@class,'account')] | //*[@data-target-selection-name*='Account']"
  };

  // ===============================================================================
  // PHASE 6: SEND REQUEST FOR REJECTION - ALTERNATIVE FLOW
  // ScopeGuid: 23fc0383-bebb-4ae3-a0e9-2c5e6b0b59aa (Same as Phase 2)
  // Application: Chrome Test Account_005 Account Salesforce - Send Request for Rejection
  // ===============================================================================
  static readonly Phase6_SendRequestForRejection = {
    // Application Card Properties (Same as Phase 2)
    scopeGuid: "23fc0383-bebb-4ae3-a0e9-2c5e6b0b59aa",
    displayName: "Chrome Test Account_005 Account Salesforce - Send Request for Rejection",
    attachMode: "ByInstance",
    healingAgentBehavior: "Job",
    interactionMode: "DebuggerApi",
    version: "V2",
    
    // Rejection Test Navigation
    rejectionTestAccount: "//a[contains(text(),'Test Account_005')] | //*[@title='Test Account_005']",
    rejectionRequestButton: "//button[contains(text(),'Submit TAM Addition/Modification Request')]",
    rejectionFormModal: "//*[@class='modal-container'] | //*[contains(@class,'uiModal')]",
    
    // Rejection Test Form (Intentionally Incomplete)
    rejectionAccountName: "//input[@name='tamAccountName'] | //input[contains(@placeholder,'Account Name')]",
    rejectionWebsite: "//input[@name='tamWebsite'] | //input[contains(@placeholder,'Website')]",
    rejectionComments: "//textarea[@name='tamComments'] | //textarea[contains(@placeholder,'Comments')]",
    
    // Rejection Test Markers
    rejectionTestComment: "//textarea[contains(@value,'REJECTION TEST')] | //textarea[contains(@placeholder,'rejection')]",
    incompleteFields: "//*[@class='requiredInput'] | //*[contains(@class,'required') and not(input[value])]",
    invalidDataMarkers: "//*[contains(@class,'error')] | //*[@class='slds-has-error']",
    
    // Submit for Rejection
    rejectionSubmitButton: "//button[contains(text(),'Submit')] | //input[@value='Submit']",
    rejectionSubmitSuccess: "//*[contains(@class,'success')] | //*[contains(text(),'submitted')]",
    rejectionRequestId: "//*[@class='recordId'] | //*[contains(@class,'request-id')]"
  };

  // ===============================================================================
  // PHASE 7: TAM REJECT REQUEST - REJECTION PROCESS
  // ScopeGuid: 393a80e9-9c74-4741-bbeb-27b416c5dac8 (Same as Phase 4)
  // Application: Chrome Home Salesforce(1) - TAM Reject Request
  // ===============================================================================
  static readonly Phase7_TAMRejectRequest = {
    // Application Card Properties (Same as Phase 4)
    scopeGuid: "393a80e9-9c74-4741-bbeb-27b416c5dac8",
    displayName: "Chrome Home Salesforce(1) - TAM Reject Request",
    attachMode: "ByInstance",
    healingAgentBehavior: "Job",
    interactionMode: "DebuggerApi",
    version: "V2",
    
    // Find Rejection Test Request
    rejectionApprovalsList: "//*[@class='listRelatedObject'] | //table[contains(@class,'approvals')]",
    rejectionRequestRow: "//tr[contains(.,'REJECTION TEST')] | //*[contains(text(),'TAM') and contains(text(),'REJECTION')]",
    rejectionApprovalLink: "//a[contains(@href,'ProcessInstance')] | //*[@data-recordid]",
    
    // Rejection Review
    rejectionDetailPage: "//*[@class='processInstanceDetailPage'] | //*[contains(@class,'approval-detail')]",
    rejectionRequestDetails: "//*[@class='detailList'] | //*[contains(@class,'record-details')]",
    rejectionReviewComments: "//*[contains(text(),'REJECTION TEST')] | //*[contains(text(),'incomplete')]",
    
    // Rejection Actions
    rejectActionButton: "//input[@value='Reject'] | //button[contains(text(),'Reject')]",
    rejectionReason: "//textarea[@name='comments'] | //textarea[contains(@placeholder,'reason')]",
    rejectionReasonRequired: "//*[@class='requiredInput'] | //*[contains(@class,'required')]",
    
    // Rejection Comments
    rejectionCommentText: "//textarea[contains(@value,'Incomplete required fields')] | //textarea[contains(@placeholder,'rejection reason')]",
    policyViolation: "//textarea[contains(@value,'Policy non-compliance')] | //textarea[contains(@value,'Invalid data')]",
    insufficientJustification: "//textarea[contains(@value,'Insufficient business justification')]",
    
    // Submit Rejection
    submitRejection: "//input[@value='Submit'] | //button[contains(text(),'Submit')]",
    rejectionConfirmation: "//*[contains(@class,'confirmMessage')] | //*[contains(text(),'rejected successfully')]",
    rejectionError: "//*[contains(@class,'errorMessage')] | //*[contains(text(),'error')]",
    
    // Status Updates
    rejectedStatus: "//*[contains(text(),'Rejected')] | //*[@class='rejected']",
    rejectionTimestamp: "//*[contains(text(),'Rejected on')] | //*[@class='rejectedDate']",
    rejectionNotification: "//*[contains(@class,'notification')] | //*[contains(text(),'notification sent')]"
  };

  // ===============================================================================
  // PHASE 8: MAIN TAM REQUEST TEST CASE - OVERALL CONTROLLER
  // ScopeGuid: 30d9f604-52f9-4fb2-8c9b-b4e1cecd2a90
  // Application: Chrome jBuzz(2) - TAM Request Test Case
  // ===============================================================================
  static readonly Phase8_MainTAMRequestTestCase = {
    // Application Card Properties
    scopeGuid: "30d9f604-52f9-4fb2-8c9b-b4e1cecd2a90",
    displayName: "Chrome jBuzz(2) - TAM Request Test Case",
    attachMode: "ByInstance",
    healingAgentBehavior: "Job",
    interactionMode: "DebuggerApi",
    version: "V2",
    
    // Overall Workflow Verification
    workflowStatus: "//*[@class='workflow-status'] | //*[contains(@class,'test-status')]",
    phaseIndicators: "//*[@class='phase-indicator'] | //*[contains(@class,'step-status')]",
    completionMarkers: "//*[contains(@class,'completed')] | //*[contains(text(),'✓')]",
    
    // Test Case Validation
    testCaseHeader: "//h1[contains(text(),'TAM Request Test Case')] | //*[@class='test-case-title']",
    testCaseId: "//*[contains(text(),'TC03')] | //*[@data-testcase-id='TC03']",
    executionLog: "//*[@class='execution-log'] | //*[contains(@class,'test-log')]",
    
    // Data Integrity Checks
    accountDataIntegrity: "//*[@class='account-data'] | //*[contains(@class,'data-integrity')]",
    tamDataConsistency: "//*[@class='tam-data'] | //*[contains(@class,'tam-consistency')]",
    approvalDataValidation: "//*[@class='approval-data'] | //*[contains(@class,'approval-validation')]",
    
    // System State Verification
    systemStateIndicator: "//*[@class='system-state'] | //*[contains(@class,'state-indicator')]",
    databaseConsistency: "//*[@class='db-consistency'] | //*[contains(@class,'data-consistency')]",
    sessionStateValidation: "//*[@class='session-state'] | //*[contains(@class,'session-validation')]",
    
    // Final Validation Elements
    overallTestResult: "//*[@class='test-result'] | //*[contains(@class,'final-result')]",
    passIndicator: "//*[contains(@class,'test-pass')] | //*[contains(text(),'PASS')]",
    failIndicator: "//*[contains(@class,'test-fail')] | //*[contains(text(),'FAIL')]",
    warningIndicator: "//*[contains(@class,'test-warning')] | //*[contains(text(),'WARNING')]",
    
    // Cleanup and Finalization
    cleanupStatus: "//*[@class='cleanup-status'] | //*[contains(@class,'cleanup')]",
    sessionCleanup: "//*[@class='session-cleanup'] | //*[contains(@class,'logout')]",
    dataCleanup: "//*[@class='data-cleanup'] | //*[contains(@class,'reset')]",
    reportGeneration: "//*[@class='report-generation'] | //*[contains(@class,'report')]"
  };

  // ===============================================================================
  // COMMON SELECTORS USED ACROSS ALL PHASES
  // ===============================================================================
  static readonly CommonSelectors = {
    // Loading and Wait Elements
    globalLoader: "//*[@class='slds-spinner'] | //*[contains(@class,'loading')]",
    pageLoader: "//*[@class='loadingIndicator'] | //*[contains(@class,'page-loading')]",
    modalLoader: "//*[@class='modal-loading'] | //*[contains(@class,'modal-spinner')]",
    
    // Error Handling
    globalError: "//*[@class='slds-notify--toast slds-theme--error'] | //*[contains(@class,'error-message')]",
    formError: "//*[@class='slds-form-element__help'] | //*[contains(@class,'field-error')]",
    validationError: "//*[@class='requiredInput'] | //*[contains(@class,'validation-error')]",
    
    // Success Messages
    globalSuccess: "//*[@class='slds-notify--toast slds-theme--success'] | //*[contains(@class,'success-message')]",
    formSuccess: "//*[contains(@class,'success')] | //*[contains(text(),'successfully')]",
    
    // Navigation Elements
    breadcrumbs: "//*[@class='slds-breadcrumb'] | //*[contains(@class,'breadcrumb')]",
    backButton: "//button[contains(text(),'Back')] | //*[@title='Back']",
    homeButton: "//a[@title='Home'] | //*[contains(@href,'home')]",
    
    // Modal and Dialog Elements
    modalContainer: "//*[@class='modal-container'] | //*[contains(@class,'uiModal')]",
    modalHeader: "//*[@class='modal-header'] | //*[contains(@class,'modal-title')]",
    modalBody: "//*[@class='modal-body'] | //*[contains(@class,'modal-content')]",
    modalFooter: "//*[@class='modal-footer'] | //*[contains(@class,'modal-actions')]",
    modalCloseButton: "//button[@class='slds-modal__close'] | //*[@title='Close']",
    
    // Form Elements
    requiredFieldIndicator: "//*[@class='requiredInput'] | //*[contains(@class,'required')]",
    fieldLabel: "//label | //*[contains(@class,'field-label')]",
    fieldHelp: "//*[@class='slds-form-element__help'] | //*[contains(@class,'field-help')]",
    
    // Buttons and Actions
    primaryButton: "//button[contains(@class,'slds-button--brand')] | //input[@type='submit']",
    secondaryButton: "//button[contains(@class,'slds-button--neutral')] | //button[contains(@class,'secondary')]",
    destructiveButton: "//button[contains(@class,'slds-button--destructive')] | //button[contains(@class,'danger')]",
    
    // User Interface Elements
    headerBar: "//*[@class='oneHeader'] | //*[contains(@class,'header')]",
    sideNavigation: "//*[@class='slds-nav'] | //*[contains(@class,'side-nav')]",
    mainContent: "//*[@class='oneMain'] | //*[contains(@class,'main-content')]",
    
    // Data Elements
    recordId: "//*[@data-recordid] | //*[contains(@class,'record-id')]",
    dataTable: "//*[@class='slds-table'] | //table[contains(@class,'data-table')]",
    dataRow: "//tr[@data-row-key-value] | //tr[contains(@class,'data-row')]",
    
    // Timing and Synchronization
    pageReady: "//body[contains(@class,'loaded')] | //*[@data-aura-rendered-by]",
    ajaxComplete: "//*[@data-aura-rendered-by] | //body[not(contains(@class,'loading'))]",
    networkIdle: "//body[not(*//*[contains(@class,'loading')])]"
  };

  // ===============================================================================
  // XPATH VALIDATION HELPERS
  // ===============================================================================
  static readonly XPathValidators = {
    // Validate element exists
    elementExists: (xpath: string) => `boolean(${xpath})`,
    
    // Validate element is visible
    elementVisible: (xpath: string) => `${xpath}[not(contains(@style,'display:none') or contains(@style,'visibility:hidden'))]`,
    
    // Validate element is enabled
    elementEnabled: (xpath: string) => `${xpath}[not(@disabled)]`,
    
    // Validate element has text
    elementHasText: (xpath: string, text: string) => `${xpath}[contains(text(),'${text}')]`,
    
    // Validate element attribute
    elementHasAttribute: (xpath: string, attribute: string, value: string) => `${xpath}[@${attribute}='${value}']`
  };

  // ===============================================================================
  // UIPATH SPECIFIC CONFIGURATION
  // ===============================================================================
  static readonly UiPathConfig = {
    // Application Card Settings
    defaultAttachMode: "ByInstance",
    defaultHealingBehavior: "Job",
    defaultInteractionMode: "DebuggerApi",
    defaultVersion: "V2",
    
    // Timeout Settings
    defaultTimeout: 30000,
    longTimeout: 60000,
    shortTimeout: 10000,
    
    // Browser Settings
    browserType: "Chrome",
    webDriverMode: null,
    isIncognito: null,
    userDataFolderMode: null,
    
    // Error Handling
    continueOnError: null,
    closeMode: null,
    
    // Connection Settings
    connectionId: null,
    inUiElement: null,
    outUiElement: null
  };
}

// ===============================================================================
// EXPORT DEFAULT FOR CONVENIENCE
// ===============================================================================
export default TC03ORxaml;
