/**
 * ===============================================================================
 * FINAL CONSOLIDATED OBJECT REPOSITORY
 * ===============================================================================
 * 
 * This file combines all object repositories from:
 * - LCobjectRepo.ts (Lead Conversion workflow)
 * - ObjectRepository.ts (Account Reassignment workflow - TC01)
 * - TC02ObjectRepositoryPW.ts (Account Reassignment Denial workflow - TC02)
 * - TC03ORxaml.ts (TAM Request workflow - TC03)
 * 
 * Organization: Grouped by functionality (Login, Leads, Accounts, etc.)
 * XPaths and selectors are preserved exactly as they appear in original files
 * 
 * ===============================================================================
 */

export class FinalObjectRepository {

  // ===============================================================================
  // LOGIN AND AUTHENTICATION ELEMENTS
  // ===============================================================================
  static readonly LOGIN = {
    // Basic Login Form Elements
    usernameInput: '#username',
    passwordInput: '#password',
    loginButton: '#Login',
    
    // Login Form Fields (From LCobjectRepo)
    LOGIN_USERNAME_FIELD: {
      selector: "",
      displayName: "Username"
    },
    LOGIN_PASSWORD_FIELD: {
      selector: "",
      displayName: "Password",
      isPassword: true
    },
    LOGIN_SUBMIT_BUTTON: {
      selector: "",
      displayName: "Log In to Sandbox(1)"
    },
    
    // Address Bar (From LCobjectRepo)
    LOGIN_ADDRESS_BAR: {
      selector: "ctrl[name='jBuzz - Google Chrome - Shambhavi (jadeglobal.com)'][role='pane'] ctrl[name='Address and search bar'][role='editable text']",
      browserUrl: "newtab",
      elementType: "InputBox"
    },
    
    // TC02 Credentials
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
    },
    
    // TC03 Login Elements (Tracy Berry Phase 1)
    Phase1_TracyBerryLogin: {
      usernameField: "//input[@id='username' or @name='username' or @type='email']",
      passwordField: "//input[@id='password' or @name='password' or @type='password']",
      loginButton: "//input[@type='submit' and @value='Log In'] | //button[contains(text(),'Log In')] | //button[@id='Login']",
      rememberMeCheckbox: "//input[@type='checkbox' and (@id='rememberUn' or contains(@name,'remember'))]",
      verificationCodeField: "//input[@id='emc' or contains(@placeholder,'verification code')]",
      verifyButton: "//input[@value='Verify' or @id='save'] | //button[contains(text(),'Verify')]",
      trustBrowserCheckbox: "//input[@id='rememberBrowser']",
      jBuzzTitle: "//title[contains(text(),'jBuzz')]",
      applicationHeader: "//h1[contains(text(),'jBuzz')] | //*[@class='appName' and contains(text(),'jBuzz')]",
      userProfile: "//*[@class='profileTrigger'] | //button[contains(@class,'profile')]",
      errorMessage: "//*[@class='loginError'] | //*[contains(@class,'error') and contains(text(),'Invalid')]",
      successIndicator: "//*[@class='oneHeader'] | //*[contains(@class,'success')]",
      loadingSpinner: "//*[@class='slds-spinner'] | //*[contains(@class,'loading')]",
      pageReadyIndicator: "//body[contains(@class,'loaded')] | //*[@data-aura-rendered-by]"
    },
    
    // TC03 CRM Operations Login (Phase 3)
    Phase3_CRMOperationsLogin: {
      currentUserProfile: "//*[@class='profileTrigger'] | //button[contains(@class,'profile')]",
      userDropdown: "//*[@class='profile-card'] | //*[contains(@class,'user-menu')]",
      logoutOption: "//a[contains(text(),'Log Out')] | //button[contains(text(),'Logout')]",
      logoutConfirmation: "//button[contains(text(),'Yes')] | //a[@title='Logout']",
      salesforceLoginForm: "//form[@name='login'] | //*[@id='login_form']",
      crmUsernameField: "//input[@id='username' or @name='username' or @type='email']",
      crmPasswordField: "//input[@id='password' or @name='password' or @type='password']",
      crmLoginButton: "//input[@type='submit' and @value='Log In'] | //button[contains(text(),'Log In')]",
      crmVerificationField: "//input[@id='emc' or contains(@placeholder,'verification code')]",
      crmVerifyButton: "//input[@value='Verify'] | //button[contains(text(),'Verify')]",
      crmTrustBrowser: "//input[@id='rememberBrowser']",
      salesforceHome: "//title[contains(text(),'Home | Salesforce')] | //*[@class='oneHeader']",
      crmDashboard: "//*[@class='dashboard'] | //*[contains(@class,'home-container')]",
      approvalQueue: "//a[contains(text(),'Approvals')] | //*[@title='Approval Requests']",
      loginError: "//*[@class='loginError'] | //*[contains(@class,'error')]",
      sessionExpired: "//*[contains(text(),'session has expired')] | //*[@class='sessionTimeout']"
    },
    
    // TC03 Tracy Berry Second Login (Phase 5)
    Phase5_TracyBerrySecondLogin: {
      crmUserMenu: "//*[@class='profileTrigger'] | //button[contains(@class,'profile')]",
      crmLogoutLink: "//a[contains(text(),'Log Out')] | //button[contains(text(),'Logout')]",
      logoutConfirm: "//button[contains(text(),'Log Out')] | //*[@title='Logout']",
      tracyLoginForm: "//form[@name='login'] | //*[@id='login_form']",
      tracyUsernameField: "//input[@id='username' or @name='username']",
      tracyPasswordField: "//input[@id='password' or @name='password']",
      tracyLoginButton: "//input[@type='submit' and @value='Log In'] | //button[contains(text(),'Log In')]",
      tracyMFAField: "//input[@id='emc' or contains(@placeholder,'verification')]",
      tracyVerifyButton: "//input[@value='Verify'] | //button[contains(text(),'Verify')]",
      tracyTrustDevice: "//input[@id='rememberBrowser']",
      tracyProfile: "//*[@class='profileTrigger'] | //button[contains(@class,'profile')]",
      salesforceHomeSecond: "//title[contains(text(),'Salesforce')] | //*[@class='oneHeader']",
      reloginSuccess: "//*[@class='oneHeader'] | //*[contains(@class,'nav-container')]",
      accountsTabVerify: "//a[@title='Accounts'] | //span[text()='Accounts']",
      accountAccessible: "//*[contains(@class,'account')] | //*[@data-target-selection-name*='Account']"
    },
    
    // URLs and Credentials
    SALESFORCE_LOGIN_URL: "https://freshworks--uat.sandbox.my.salesforce.com/",
    LOGIN_USERNAME: "tracy.berry@freshworks.com.uat",
    LOGIN_PASSWORD: "Test@12345"
  };

  // ===============================================================================
  // LEADS MANAGEMENT ELEMENTS
  // ===============================================================================
  static readonly LEADS = {
    // Lead Navigation (From LCobjectRepo)
    FRESHWORKS_CRM_BUTTON: {
      selector: "webctrl[sfl-path='oneOne/lafAppLayoutHost:host/navexDesktopLayoutContainer/navexContentRegionNavContainer:contentRegionNavContainer/navexStandardManager/oneAppNavContainer:appnav/auraIf/oneAppnav:oneAppNav'][tag='ONE-APPNAV'] webctrl[idx='2'][tag='ONE-APP-NAV-BAR-ITEM-ROOT']",
      browserUrl: "freshworks--uat.sandbox.lightning.force.com/lightning/page/home",
      displayName: "Freshworks CRM",
      cvTextArgument: "Leads"
    },
    
    // Lead Creation Elements
    NEW_LEAD_BUTTON: {
      selector: "",
      displayName: "New"
    },
    SALUTATION_FIELD: {
      selector: "",
      displayName: "Salutation"
    },
    LAST_NAME_FIELD: {
      selector: "",
      displayName: "*Last Name",
      text: "Demo_01"
    },
    COMPANY_FIELD: {
      selector: "",
      displayName: "*Company",
      text: "JG"
    },
    SAVE_BUTTON: {
      selector: "",
      displayName: "Save"
    },
    
    // Lead Selection and Management
    DEMO_01_LEAD: {
      selector: "webctrl[sfl-path='oneOne/lafAppLayoutHost:host/navexDesktopLayoutContainer/navexContentRegionNavContainer:contentRegionNavContainer/navexStandardManager/navexSplitViewWrapper:splitViewWrapper/lafPageHost:pageHost/oneConsoleObjectHome/auraIf/lstObjectHomeWrapper:lwcLVM/auraIf/lstObjectHome:lwcOH'][tag='LST-OBJECT-HOME'] webctrl[tag='TABLE'] webctrl[aaname='Demo_01'][tableRow='2'][tag='SPAN']",
      browserUrl: "freshworks--uat.sandbox.lightning.force.com/lightning/o/Lead/list",
      displayName: "Demo_01",
      cvTextArgument: "Demo_01"
    },
    
    // Lead Conversion Elements
    CONVERT_BUTTON: {
      selector: "webctrl[sfl-path='oneOne/lafAppLayoutHost:host/navexDesktopLayoutContainer/navexContentRegionNavContainer:contentRegionNavContainer/navexStandardManager/lafSinglePaneWindowManager:contentManager/lafPageHost/oneRecordHomeFlexipage2Wrapper/oneRecordHomeFlexipage2:recordHomeFlexipage2'][tag='ONE-RECORD-HOME-FLEXIPAGE2'] webctrl[aaname='Convert'][tag='BUTTON']",
      browserUrl: "freshworks--uat.sandbox.lightning.force.com/lightning/r/Lead/00QDG00000EaDCK2A3/view",
      displayName: "Convert",
      cvTextArgument: "Convert"
    },
    CONVERT_SUBMIT_BUTTON: {
      selector: "webctrl[sfl-path='uiPanelManager2/uiModal:modal/runtime_sales_leadConvertDesktop/runtime_sales_leadConvertModalFooter/lightningButton:submitConvert/auraHtml:privateButton'][tag='BUTTON'][type='button']",
      browserUrl: "freshworks--uat.sandbox.lightning.force.com/lightning/r/Lead/00QDG00000EaDCK2A3/view",
      displayName: "Convert(1)",
      cvTextArgument: "Convert"
    },
    
    // Lead Applications Information
    SALESFORCE_LEADS_APPLICATION: {
      selector: "html[app='chrome.exe'][title='Recently Viewed | Leads | Salesforce']",
      url: "https://freshworks--uat.sandbox.lightning.force.com/lightning/o/Lead/list?filterName=__Recent",
      browserType: "Chrome"
    },
    SALESFORCE_LEAD_DETAIL_APPLICATION: {
      selector: "html[app='chrome.exe'][title='Demo_01 | Lead | Salesforce']",
      url: "https://freshworks--uat.sandbox.lightning.force.com/lightning/r/Lead/00QDG00000EaDCK2A3/view",
      browserType: "Chrome"
    }
  };

  // ===============================================================================
  // ACCOUNTS MANAGEMENT ELEMENTS
  // ===============================================================================
  static readonly ACCOUNTS = {
    // Account Navigation (From ObjectRepository and TC02)
    accountsLink: { role: 'link', name: 'Accounts' },
    accountsTab: "//a[@title='Accounts' or contains(@href,'Account')] | //span[text()='Accounts']",
    
    // Account Selection (From ObjectRepository)
    targetAccountLink: { role: 'link', name: '4C CONSULTING' },
    consultingAccountLink: "link[name='4C CONSULTING']",
    
    // TC03 Account Selection
    testAccount005: "//a[contains(text(),'Test Account_005')] | //*[@title='Test Account_005']",
    accountDetailHeader: "//h1[contains(text(),'Test Account_005')] | //*[@class='recordTitle']",
    accountId: "//*[@data-target-selection-name='sfdc:RecordField.Account.Id']",
    
    // Account Search Elements (TC03)
    searchBox: "//input[@placeholder='Search Accounts...' or contains(@placeholder,'Search')]",
    searchButton: "//button[@type='submit' or @title='Search'] | //*[contains(@class,'search-button')]",
    
    // Account Reassignment Elements
    requestReassignmentButton: { role: 'button', name: 'Request Reassignment' },
    requestReassignmentHeading: "heading[name='Request Reassignment']",
    searchPeoplePlaceholder: 'Search People...',
    searchPeopleInput: "input[placeholder='Search People...']",
    saveButton: { role: 'button', name: 'Save' },
    
    // User Selection for Reassignment
    avaKimLinkText: 'a:has-text("Ava Kim")',
    avaKimOption: "//div[@title='Ava Kim']",
    
    // Reason Input - XPath exactly as in original
    reasonInputXPath: '//div[@class="uiInput uiInputText uiInput--default uiInput--input"]/input',
    reasonField: "//div[@class='uiInput uiInputText uiInput--default uiInput--input']/input",
    
    // Account Owner Verification
    tracyBerryOwnerText: "//span[text()='Tracy Berry']//ancestor::span[@class='slds-truncate']",
    
    // Test Data
    testData: {
      accountName: '4C CONSULTING',
      targetUser: 'Ava Kim',
      newOwner: "Ava Kim",
      reasonText: "wrong vertical"
    }
  };

  // ===============================================================================
  // TAM (TECHNICAL ACCOUNT MANAGER) REQUEST ELEMENTS
  // ===============================================================================
  static readonly TAM_REQUESTS = {
    // TAM Request Form Elements (From TC03 Phase 2)
    tamRequestButton: "//button[contains(text(),'Submit TAM Addition/Modification Request')] | //*[@title='Submit TAM Addition/Modification Request']",
    tamRequestModal: "//*[@class='modal-container'] | //*[contains(@class,'uiModal')]",
    tamRequestForm: "//form[contains(@class,'tam-request')] | //*[@data-form-type='tam-request']",
    
    // TAM Form Fields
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
    
    // TAM Form Actions
    saveButton: "//button[contains(text(),'Save')] | //input[@value='Save' and @type='submit']",
    submitButton: "//button[contains(text(),'Submit')] | //input[@value='Submit' and @type='submit']",
    cancelButton: "//button[contains(text(),'Cancel')] | //a[contains(text(),'Cancel')]",
    
    // TAM Success and Error Messages
    successMessage: "//*[contains(@class,'success') and contains(text(),'submitted')] | //*[@class='slds-notify--toast slds-theme--success']",
    errorMessage: "//*[contains(@class,'error')] | //*[@class='slds-notify--toast slds-theme--error']",
    validationError: "//*[@class='slds-form-element__help'] | //*[contains(@class,'field-error')]",
    formLoader: "//*[@class='slds-spinner'] | //*[contains(@class,'loading')]",
    submitLoader: "//button[contains(@class,'loading')] | //*[@class='slds-button--brand slds-is-loading']",
    
    // TAM Rejection Test Elements (Phase 6)
    rejectionTestAccount: "//a[contains(text(),'Test Account_005')] | //*[@title='Test Account_005']",
    rejectionRequestButton: "//button[contains(text(),'Submit TAM Addition/Modification Request')]",
    rejectionFormModal: "//*[@class='modal-container'] | //*[contains(@class,'uiModal')]",
    rejectionAccountName: "//input[@name='tamAccountName'] | //input[contains(@placeholder,'Account Name')]",
    rejectionWebsite: "//input[@name='tamWebsite'] | //input[contains(@placeholder,'Website')]",
    rejectionComments: "//textarea[@name='tamComments'] | //textarea[contains(@placeholder,'Comments')]",
    rejectionTestComment: "//textarea[contains(@value,'REJECTION TEST')] | //textarea[contains(@placeholder,'rejection')]",
    incompleteFields: "//*[@class='requiredInput'] | //*[contains(@class,'required') and not(input[value])]",
    invalidDataMarkers: "//*[contains(@class,'error')] | //*[@class='slds-has-error']",
    rejectionSubmitButton: "//button[contains(text(),'Submit')] | //input[@value='Submit']",
    rejectionSubmitSuccess: "//*[contains(@class,'success')] | //*[contains(text(),'submitted')]",
    rejectionRequestId: "//*[@class='recordId'] | //*[contains(@class,'request-id')]"
  };

  // ===============================================================================
  // APPROVAL AND NOTIFICATION ELEMENTS
  // ===============================================================================
  static readonly APPROVALS = {
    // Navigation to Approvals
    notificationsButton: { role: 'button', name: 'Notifications' },
    appLauncherButton: "button[name='App Launcher']",
    appSearchPlaceholder: "input[placeholder='Search apps and items...']",
    approvalRequestsOption: "option[name='Approval Requests']",
    
    // TC03 Approval Navigation
    appLauncher: "//button[@class='slds-button slds-icon-waffle_container'] | //*[@title='App Launcher']",
    approvalProcesses: "//a[contains(text(),'Approval Processes')] | //*[@title='Approval Processes']",
    pendingApprovals: "//a[contains(text(),'Items to Approve')] | //*[@title='Items to Approve']",
    myApprovals: "//a[contains(text(),'My Approvals')] | //*[contains(@href,'approval')]",
    
    // Approval Notification Elements
    accountNotificationXPath: '//span[contains(text(), \'Account Name: 4C CONSULTING\')]',
    accountNotificationText: "//span[contains(text(), 'Account Name: 4C CONSULTING')]",
    
    // TC03 Approval Queue
    approvalsList: "//*[@class='listRelatedObject'] | //table[contains(@class,'approvals')]",
    tamApprovalRow: "//tr[contains(.,'TAM Addition/Modification')] | //*[contains(text(),'TAM') and contains(text(),'Request')]",
    approvalLink: "//a[contains(@href,'ProcessInstance')] | //*[@data-recordid]",
    
    // Approval Details
    approvalDetailPage: "//*[@class='processInstanceDetailPage'] | //*[contains(@class,'approval-detail')]",
    requestDetails: "//*[@class='detailList'] | //*[contains(@class,'record-details')]",
    submitterInfo: "//*[contains(text(),'Submitted by')] | //*[@class='submitter']",
    requestType: "//*[contains(text(),'TAM Addition/Modification')] | //*[@class='request-type']",
    
    // Approval Actions
    approveButton: { role: 'button', name: 'Approve' },
    rejectButton: { role: 'button', name: 'Reject' },
    rejectSpanButton: "//span[text()='Reject']",
    
    // TC03 Approval Actions
    approveButtonTC03: "//input[@value='Approve'] | //button[contains(text(),'Approve')]",
    rejectButtonTC03: "//input[@value='Reject'] | //button[contains(text(),'Reject')]",
    reassignButton: "//input[@value='Reassign'] | //button[contains(text(),'Reassign')]",
    
    // Comments and Reason Fields
    commentsLabel: 'Comments',
    commentsLabelTC02: "label[name='Comments']",
    commentTextareaXPath: '//textarea[@class=\'inputTextArea cuf-messageTextArea textarea\']',
    approvalComments: "//textarea[@name='comments'] | //textarea[contains(@placeholder,'Comments')]",
    commentsRequired: "//*[@class='requiredInput'] | //*[contains(@class,'required')]",
    
    // Final Approval Actions
    finalApproveSpanXPath: '//span[text()=\'Approve\']',
    confirmApproval: "//input[@value='Submit'] | //button[contains(text(),'Submit')]",
    
    // Success and Error Messages
    approvalSuccess: "//*[contains(@class,'confirmMessage')] | //*[contains(text(),'approved successfully')]",
    approvalError: "//*[contains(@class,'errorMessage')] | //*[contains(text(),'error')]",
    
    // Status Updates
    statusField: "//*[@class='status'] | //*[contains(@class,'approval-status')]",
    approvedStatus: "//*[contains(text(),'Approved')] | //*[@class='approved']",
    lastModified: "//*[contains(text(),'Last Modified')] | //*[@class='lastModified']",
    
    // Rejection Flow Elements
    rejectionReason: "//textarea[@name='comments'] | //textarea[contains(@placeholder,'reason')]",
    rejectionReasonRequired: "//*[@class='requiredInput'] | //*[contains(@class,'required')]",
    rejectionCommentText: "//textarea[contains(@value,'Incomplete required fields')] | //textarea[contains(@placeholder,'rejection reason')]",
    policyViolation: "//textarea[contains(@value,'Policy non-compliance')] | //textarea[contains(@value,'Invalid data')]",
    insufficientJustification: "//textarea[contains(@value,'Insufficient business justification')]",
    submitRejection: "//input[@value='Submit'] | //button[contains(text(),'Submit')]",
    rejectionConfirmation: "//*[contains(@class,'confirmMessage')] | //*[contains(text(),'rejected successfully')]",
    rejectionError: "//*[contains(@class,'errorMessage')] | //*[contains(text(),'error')]",
    rejectedStatus: "//*[contains(text(),'Rejected')] | //*[@class='rejected']",
    rejectionTimestamp: "//*[contains(text(),'Rejected on')] | //*[@class='rejectedDate']",
    rejectionNotification: "//*[contains(@class,'notification')] | //*[contains(text(),'notification sent')]",
    
    // Test Data
    rejectionComment: "Request denied for testing purposes."
  };

  // ===============================================================================
  // SETUP AND USER MANAGEMENT ELEMENTS
  // ===============================================================================
  static readonly SETUP = {
    // Setup Navigation
    quickFindPlaceholder: 'Quick Find',
    searchSetupInputXPath: '//input[@title=\'Search Setup\']',
    setupSearchField: "//input[@title='Search Setup']",
    
    // User Management
    nehaVermaSpanXPath: '//span[@title=\'Neha Verma\']',
    nehaVermaSpan: "//span[@title='Neha Verma']",
    searchUser: "Neha Verma",
    
    // User Impersonation
    usersFrame: 'iframe[title="Users"]',
    userImpersonationFrame: 'iframe[title="User: Neha Verma ~ Salesforce - Unlimited Edition"]',
    usersFrameSelector: 'iframe[title="Users"]',
    userFrameSelector: 'iframe[title="User: Neha Verma ~ Salesforce - Unlimited Edition"]',
    
    // Frame Elements
    loginButtonInFrame: { role: 'button', name: 'Login' },
    logoutAsNehaVermaLink: { role: 'link', name: 'Log out as Neha Verma' },
    loginButtonInFrameTC02: "button[name='Login']",
    logoutAsNehaLink: "link[name='Log out as Neha Verma']",
    
    // Test Data
    impersonationUser: 'Neha Verma',
    quickFindText: 'Quick Find'
  };

  // ===============================================================================
  // NAVIGATION AND COMMON UI ELEMENTS
  // ===============================================================================
  static readonly NAVIGATION = {
    // Profile and User Actions
    viewProfileButton: { role: 'button', name: 'View profile' },
    logoutLink: { role: 'link', name: 'Log Out' },
    
    // Chrome and Application Elements
    CHROME_APPLICATION: {
      selector: "html[app='chrome.exe'][title='jBuzz']",
      url: "chrome://newtab/",
      browserType: "Chrome"
    },
    SALESFORCE_HOME_APPLICATION: {
      selector: "html[app='chrome.exe'][title='Home | Salesforce']",
      url: "https://freshworks--uat.sandbox.lightning.force.com/lightning/page/home",
      browserType: "Chrome"
    },
    
    // TC03 Common Navigation Elements
    breadcrumbs: "//*[@class='slds-breadcrumb'] | //*[contains(@class,'breadcrumb')]",
    backButton: "//button[contains(text(),'Back')] | //*[@title='Back']",
    homeButton: "//a[@title='Home'] | //*[contains(@href,'home')]",
    
    // Header and Main Areas
    headerBar: "//*[@class='oneHeader'] | //*[contains(@class,'header')]",
    sideNavigation: "//*[@class='slds-nav'] | //*[contains(@class,'side-nav')]",
    mainContent: "//*[@class='oneMain'] | //*[contains(@class,'main-content')]"
  };

  // ===============================================================================
  // MODAL AND DIALOG ELEMENTS
  // ===============================================================================
  static readonly MODALS = {
    // Modal Container Elements
    modalContainer: "//*[@class='modal-container'] | //*[contains(@class,'uiModal')]",
    modalHeader: "//*[@class='modal-header'] | //*[contains(@class,'modal-title')]",
    modalBody: "//*[@class='modal-body'] | //*[contains(@class,'modal-content')]",
    modalFooter: "//*[@class='modal-footer'] | //*[contains(@class,'modal-actions')]",
    modalCloseButton: "//button[@class='slds-modal__close'] | //*[@title='Close']",
    
    // Loading States
    modalLoader: "//*[@class='modal-loading'] | //*[contains(@class,'modal-spinner')]"
  };

  // ===============================================================================
  // FORM ELEMENTS AND VALIDATION
  // ===============================================================================
  static readonly FORMS = {
    // Form Element Indicators
    requiredFieldIndicator: "//*[@class='requiredInput'] | //*[contains(@class,'required')]",
    fieldLabel: "//label | //*[contains(@class,'field-label')]",
    fieldHelp: "//*[@class='slds-form-element__help'] | //*[contains(@class,'field-help')]",
    
    // Button Types
    primaryButton: "//button[contains(@class,'slds-button--brand')] | //input[@type='submit']",
    secondaryButton: "//button[contains(@class,'slds-button--neutral')] | //button[contains(@class,'secondary')]",
    destructiveButton: "//button[contains(@class,'slds-button--destructive')] | //button[contains(@class,'danger')]",
    
    // Error and Success States
    globalError: "//*[@class='slds-notify--toast slds-theme--error'] | //*[contains(@class,'error-message')]",
    formError: "//*[@class='slds-form-element__help'] | //*[contains(@class,'field-error')]",
    validationError: "//*[@class='requiredInput'] | //*[contains(@class,'validation-error')]",
    globalSuccess: "//*[@class='slds-notify--toast slds-theme--success'] | //*[contains(@class,'success-message')]",
    formSuccess: "//*[contains(@class,'success')] | //*[contains(text(),'successfully')]"
  };

  // ===============================================================================
  // DATA AND TABLE ELEMENTS
  // ===============================================================================
  static readonly DATA = {
    // Record and Data Elements
    recordId: "//*[@data-recordid] | //*[contains(@class,'record-id')]",
    dataTable: "//*[@class='slds-table'] | //table[contains(@class,'data-table')]",
    dataRow: "//tr[@data-row-key-value] | //tr[contains(@class,'data-row')]"
  };

  // ===============================================================================
  // LOADING AND TIMING ELEMENTS
  // ===============================================================================
  static readonly LOADING = {
    // Loading Indicators
    globalLoader: "//*[@class='slds-spinner'] | //*[contains(@class,'loading')]",
    pageLoader: "//*[@class='loadingIndicator'] | //*[contains(@class,'page-loading')]",
    
    // Page Ready Indicators
    pageReady: "//body[contains(@class,'loaded')] | //*[@data-aura-rendered-by]",
    ajaxComplete: "//*[@data-aura-rendered-by] | //body[not(contains(@class,'loading'))]",
    networkIdle: "//body[not(*//*[contains(@class,'loading')])]"
  };

  // ===============================================================================
  // SCOPE IDENTIFIERS AND METADATA
  // ===============================================================================
  static readonly SCOPE_IDENTIFIERS = {
    // LCobjectRepo Scope GUIDs
    LOGIN_SCOPE_GUID: "2692e933-aae5-4fb5-9fab-ad55d93b255b",
    LEAD_CREATION_SCOPE_GUID: "21f01509-69e7-4a22-8c2b-50b3b3d4fa36",
    LEAD_CONVERSION_SCOPE_GUID: "80bcfb18-4911-468d-846b-6e5a2ca48b12",
    
    // Element References (GUIDs from original XAML)
    REFERENCES: {
      ADDRESS_BAR: "bd_HiFDTo0OcjdvKlC_SEA/pZ-bkdoV0UmP2UsYvCtZIA",
      FRESHWORKS_CRM: "bd_HiFDTo0OcjdvKlC_SEA/oS5Sb4kPjUmIdmu7OPmE2w",
      DEMO_01_LEAD: "bd_HiFDTo0OcjdvKlC_SEA/AW3QtrE2FkOJ25VOeCHHkA",
      CONVERT_BUTTON: "bd_HiFDTo0OcjdvKlC_SEA/YuJnrAN-70eK3wCeZ0VMSA",
      CONVERT_SUBMIT: "bd_HiFDTo0OcjdvKlC_SEA/ky-ENdL_UkCm8lo851mmAQ"
    },
    
    // Element GUIDs
    ELEMENT_GUIDS: {
      ADDRESS_BAR: "8bf030a0-9283-4629-9c67-709cc9a8eaba",
      FRESHWORKS_CRM: "b8d32a20-a241-4384-bb10-2fc2bff53bed",
      DEMO_01_LEAD: "5c6fc1c8-8e9c-4272-8b44-6c65249e5b1b",
      CONVERT_BUTTON: "e6ac0fc3-c065-4d16-8be0-6f3dae3ba231",
      CONVERT_SUBMIT: "89e09a0d-9a6b-4908-bed3-bb2137c8d45d"
    },
    
    // Content Hashes
    CONTENT_HASHES: {
      LOGIN_PAGE: "vhRciGTcsEaKtT0qdtToFA",
      SALESFORCE_HOME: "9IVeHzQllEGLUaTFEOdJEQ",
      SALESFORCE_LEADS: "gGRwhAjTt02dXv7UNYVXiA"
    },
    
    // CV Screen IDs
    CV_SCREEN_IDS: {
      ADDRESS_BAR: "dbdb0d1c-f3a9-4fb2-a09d-1094b792d816",
      FRESHWORKS_CRM: "7da6b314-80ec-43ea-abf3-95735647c12d",
      DEMO_01_LEAD: "f24d9b66-fd8a-428e-a0a0-ab7e122285fc",
      CONVERT_BUTTON: "5644c35c-ed79-47bc-82a9-e05a18e4dadd",
      CONVERT_SUBMIT: "791aa4f6-18d0-4487-9585-ede0b569433b"
    },
    
    // Design Time Rectangles
    DESIGN_TIME_RECTANGLES: {
      ADDRESS_BAR: "246, 87, 1130, 37",
      FRESHWORKS_CRM: "452, 352, 125, 48",
      DEMO_01_LEAD: "175, 598, 80, 26",
      CONVERT_BUTTON: "1355, 377, 120, 47",
      CONVERT_SUBMIT: "1595, 846, 120, 47"
    },
    
    // CV Element Areas
    CV_ELEMENT_AREAS: {
      ADDRESS_BAR: "183, 78, 1303, 52",
      FRESHWORKS_CRM: "532, 365, 30, 27",
      CONVERT_BUTTON: "1354, 376, 122, 50",
      CONVERT_SUBMIT: "1593, 845, 125, 51"
    },
    
    // CV Text Areas
    CV_TEXT_AREAS: {
      FRESHWORKS_CRM: "468, 366, 52, 19",
      DEMO_01_LEAD: "174, 602, 81, 22",
      CONVERT_BUTTON: "1379, 392, 72, 18",
      CONVERT_SUBMIT: "1619, 861, 73, 18"
    }
  };

  // ===============================================================================
  // CONFIGURATION AND SETTINGS
  // ===============================================================================
  static readonly CONFIG = {
    // Keyboard Shortcuts
    ENTER_SHORTCUT: "[d(hk)][k(enter)][u(hk)]",
    
    // Wait and Interaction Settings
    INTERACTION_MODE_HARDWARE: "HardwareEvents",
    INTERACTION_MODE_SIMULATE: "Simulate",
    INTERACTION_MODE_DEBUGGER_API: "DebuggerApi",
    
    // Click Types
    CLICK_TYPE_SINGLE: "Single",
    MOUSE_BUTTON_LEFT: "Left",
    
    // Scroll Settings
    SCROLL_DIRECTION_DOWN: "Down",
    SCROLL_MOVEMENT_UNITS: 10,
    
    // Delay Settings
    LOGIN_DELAY_AFTER: 10,
    
    // Timeout Settings
    loginTimeout: 60000,
    standardWait: 5000,
    shortWait: 3000,
    verificationTimeout: 60000,
    defaultTimeout: 30000,
    longTimeout: 60000,
    
    // UiPath Configuration
    UiPathConfig: {
      defaultAttachMode: "ByInstance",
      defaultHealingBehavior: "Job",
      defaultInteractionMode: "DebuggerApi",
      defaultVersion: "V2",
      browserType: "Chrome",
      webDriverMode: null,
      isIncognito: null,
      userDataFolderMode: null,
      continueOnError: null,
      closeMode: null,
      connectionId: null,
      inUiElement: null,
      outUiElement: null
    }
  };

  // ===============================================================================
  // XPATH COLLECTIONS AND VALIDATION
  // ===============================================================================
  static readonly XPATHS = {
    // All XPaths in one place for easy reference
    reasonInput: '//div[@class="uiInput uiInputText uiInput--default uiInput--input"]/input',
    searchSetup: '//input[@title=\'Search Setup\']',
    nehaVermaSpan: '//span[@title=\'Neha Verma\']',
    accountNotification: '//span[contains(text(), \'Account Name: 4C CONSULTING\')]',
    commentTextarea: '//textarea[@class=\'inputTextArea cuf-messageTextArea textarea\']',
    finalApproveSpan: '//span[text()=\'Approve\']',
    avaKimSelection: "//div[@title='Ava Kim']",
    reasonInputField: "//div[@class='uiInput uiInputText uiInput--default uiInput--input']/input",
    setupSearchInput: "//input[@title='Search Setup']",
    nehaVermaTitle: "//span[@title='Neha Verma']",
    rejectSpanButton: "//span[text()='Reject']",
    tracyBerryOwner: "//span[text()='Tracy Berry']//ancestor::span[@class='slds-truncate']"
  };

  // ===============================================================================
  // ROLE-BASED SELECTORS
  // ===============================================================================
  static readonly ROLE_SELECTORS = {
    buttons: {
      viewProfile: { role: 'button', name: 'View profile' },
      requestReassignment: { role: 'button', name: 'Request Reassignment' },
      save: { role: 'button', name: 'Save' },
      approve: { role: 'button', name: 'Approve' },
      reject: { role: 'button', name: 'Reject' },
      notifications: { role: 'button', name: 'Notifications' },
      loginInFrame: { role: 'button', name: 'Login' },
      appLauncher: { role: 'button', name: 'App Launcher' }
    },
    
    links: {
      logout: { role: 'link', name: 'Log Out' },
      accounts: { role: 'link', name: 'Accounts' },
      targetAccount: { role: 'link', name: '4C CONSULTING' },
      logoutAsNeha: { role: 'link', name: 'Log out as Neha Verma' }
    },
    
    headings: {
      requestReassignment: { role: 'heading', name: 'Request Reassignment' }
    },
    
    options: {
      approvalRequests: { role: 'option', name: 'Approval Requests' }
    }
  };

  // ===============================================================================
  // UTILITY FUNCTIONS
  // ===============================================================================
  static readonly UTILS = {
    /**
     * Get account link by name
     */
    getAccountLink: (accountName: string) => ({
      role: 'link' as const,
      name: accountName
    }),

    /**
     * Get user link with has-text selector
     */
    getUserHasTextLink: (userName: string) => `a:has-text("${userName}")`,

    /**
     * Get span with contains text for notifications
     */
    getAccountNotificationXPath: (accountName: string) => 
      `//span[contains(text(), 'Account Name: ${accountName}')]`,

    /**
     * Get iframe by title
     */
    getIFrameByTitle: (title: string) => `iframe[title="${title}"]`,

    /**
     * Get span by title attribute
     */
    getSpanByTitle: (title: string) => `//span[@title='${title}']`,

    /**
     * Get role-based selector object
     */
    getRoleSelector: (type: 'button' | 'link' | 'heading' | 'option', name: string) => {
      return { role: type, name: name };
    },

    /**
     * Validate XPath selector format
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
  };

  // ===============================================================================
  // TEST DATA VALUES
  // ===============================================================================
  static readonly TEST_DATA = {
    // User Information
    users: {
      originalOwner: "Tracy Berry",
      newOwner: "Ava Kim",
      approver: "udayasree.annavaram",
      testUser: "Neha Verma",
      impersonationUser: 'Neha Verma'
    },
    
    // Account Information
    accounts: {
      targetAccount: "4C CONSULTING",
      accountName: '4C CONSULTING',
      testAccount: "Test Account_005"
    },
    
    // Form Data
    formInputs: {
      reassignmentReason: "wrong vertical",
      rejectionComment: "Request denied for testing purposes.",
      reasonText: "wrong vertical"
    },
    
    // Search Data
    searchData: {
      searchPeopleText: 'Search People...',
      quickFindText: 'Quick Find'
    },
    
    // URLs
    urls: {
      initialPage: "https://freshworks--uat.sandbox.my.salesforce.com/",
      setupPage: "https://freshworks--uat.sandbox.my.salesforce-setup.com/lightning/setup/SetupOneHome/home"
    }
  };
}

// ===============================================================================
// EXPORT DEFAULT FOR EASY IMPORTING
// ===============================================================================
export default FinalObjectRepository;

// ===============================================================================
// BACKWARD COMPATIBILITY EXPORTS
// ===============================================================================
export const LocatorUtils = FinalObjectRepository.UTILS;
export const ObjectRepository = {
  LoginPage: {
    usernameInput: FinalObjectRepository.LOGIN.usernameInput,
    passwordInput: FinalObjectRepository.LOGIN.passwordInput,
    loginButton: FinalObjectRepository.LOGIN.loginButton
  },
  Navigation: {
    viewProfileButton: FinalObjectRepository.NAVIGATION.viewProfileButton,
    logoutLink: FinalObjectRepository.NAVIGATION.logoutLink,
    accountsLink: FinalObjectRepository.ACCOUNTS.accountsLink,
    notificationsButton: FinalObjectRepository.APPROVALS.notificationsButton
  },
  AccountPage: {
    targetAccountLink: FinalObjectRepository.ACCOUNTS.targetAccountLink,
    requestReassignmentButton: FinalObjectRepository.ACCOUNTS.requestReassignmentButton,
    searchPeoplePlaceholder: FinalObjectRepository.ACCOUNTS.searchPeoplePlaceholder,
    saveButton: FinalObjectRepository.ACCOUNTS.saveButton,
    avaKimLinkText: FinalObjectRepository.ACCOUNTS.avaKimLinkText,
    reasonInputXPath: FinalObjectRepository.ACCOUNTS.reasonInputXPath
  },
  XPaths: FinalObjectRepository.XPATHS,
  RoleSelectors: FinalObjectRepository.ROLE_SELECTORS,
  TestDataValues: FinalObjectRepository.TEST_DATA
};

export const LCObjectRepository = {
  SALESFORCE_LOGIN_URL: FinalObjectRepository.LOGIN.SALESFORCE_LOGIN_URL,
  LOGIN_USERNAME: FinalObjectRepository.LOGIN.LOGIN_USERNAME,
  LOGIN_PASSWORD: FinalObjectRepository.LOGIN.LOGIN_PASSWORD
};

export const TC02PlaywrightObjectRepository = {
  LoginPage: {
    username: FinalObjectRepository.LOGIN.usernameInput,
    password: FinalObjectRepository.LOGIN.passwordInput,
    loginButton: FinalObjectRepository.LOGIN.loginButton,
    credentials: FinalObjectRepository.LOGIN.credentials
  },
  XPathSelectors: FinalObjectRepository.XPATHS,
  TestData: FinalObjectRepository.TEST_DATA
};

export const TC03ORxaml = {
  Phase1_TracyBerryLogin: FinalObjectRepository.LOGIN.Phase1_TracyBerryLogin,
  Phase2_SendTAMRequest: FinalObjectRepository.TAM_REQUESTS,
  Phase3_CRMOperationsLogin: FinalObjectRepository.LOGIN.Phase3_CRMOperationsLogin,
  Phase4_TAMApproveRequest: FinalObjectRepository.APPROVALS,
  Phase5_TracyBerrySecondLogin: FinalObjectRepository.LOGIN.Phase5_TracyBerrySecondLogin
};
