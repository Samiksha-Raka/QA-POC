export class LCObjectRepository {
    
    // Tracy Berry Login Script Selectors
    static readonly LOGIN_ADDRESS_BAR = {
        selector: "ctrl[name='jBuzz - Google Chrome - Shambhavi (jadeglobal.com)'][role='pane'] ctrl[name='Address and search bar'][role='editable text']",
        browserUrl: "newtab",
        elementType: "InputBox"
    };

    static readonly LOGIN_USERNAME_FIELD = {
        selector: "", // Empty selector from original XAML
        displayName: "Username"
    };

    static readonly LOGIN_PASSWORD_FIELD = {
        selector: "", // Empty selector from original XAML
        displayName: "Password",
        isPassword: true
    };

    static readonly LOGIN_SUBMIT_BUTTON = {
        selector: "", // Empty selector from original XAML
        displayName: "Log In to Sandbox(1)"
    };

    // Step1 Lead Creation Script Selectors
    static readonly FRESHWORKS_CRM_BUTTON = {
        selector: "webctrl[sfl-path='oneOne/lafAppLayoutHost:host/navexDesktopLayoutContainer/navexContentRegionNavContainer:contentRegionNavContainer/navexStandardManager/oneAppNavContainer:appnav/auraIf/oneAppnav:oneAppNav'][tag='ONE-APPNAV'] webctrl[idx='2'][tag='ONE-APP-NAV-BAR-ITEM-ROOT']",
        browserUrl: "freshworks--uat.sandbox.lightning.force.com/lightning/page/home",
        displayName: "Freshworks CRM",
        cvTextArgument: "Leads"
    };

    static readonly NEW_LEAD_BUTTON = {
        selector: "", // Empty selector from original XAML
        displayName: "New"
    };

    static readonly SALUTATION_FIELD = {
        selector: "", // Empty selector from original XAML
        displayName: "Salutation"
    };

    static readonly LAST_NAME_FIELD = {
        selector: "", // Empty selector from original XAML
        displayName: "*Last Name",
        text: "Demo_01"
    };

    static readonly COMPANY_FIELD = {
        selector: "", // Empty selector from original XAML
        displayName: "*Company",
        text: "JG"
    };

    static readonly SAVE_BUTTON = {
        selector: "", // Empty selector from original XAML
        displayName: "Save"
    };

    // Step2 Lead Conversion Script Selectors
    static readonly DEMO_01_LEAD = {
        selector: "webctrl[sfl-path='oneOne/lafAppLayoutHost:host/navexDesktopLayoutContainer/navexContentRegionNavContainer:contentRegionNavContainer/navexStandardManager/navexSplitViewWrapper:splitViewWrapper/lafPageHost:pageHost/oneConsoleObjectHome/auraIf/lstObjectHomeWrapper:lwcLVM/auraIf/lstObjectHome:lwcOH'][tag='LST-OBJECT-HOME'] webctrl[tag='TABLE'] webctrl[aaname='Demo_01'][tableRow='2'][tag='SPAN']",
        browserUrl: "freshworks--uat.sandbox.lightning.force.com/lightning/o/Lead/list",
        displayName: "Demo_01",
        cvTextArgument: "Demo_01"
    };

    static readonly CONVERT_BUTTON = {
        selector: "webctrl[sfl-path='oneOne/lafAppLayoutHost:host/navexDesktopLayoutContainer/navexContentRegionNavContainer:contentRegionNavContainer/navexStandardManager/lafSinglePaneWindowManager:contentManager/lafPageHost/oneRecordHomeFlexipage2Wrapper/oneRecordHomeFlexipage2:recordHomeFlexipage2'][tag='ONE-RECORD-HOME-FLEXIPAGE2'] webctrl[aaname='Convert'][tag='BUTTON']",
        browserUrl: "freshworks--uat.sandbox.lightning.force.com/lightning/r/Lead/00QDG00000EaDCK2A3/view",
        displayName: "Convert",
        cvTextArgument: "Convert"
    };

    static readonly CONVERT_SUBMIT_BUTTON = {
        selector: "webctrl[sfl-path='uiPanelManager2/uiModal:modal/runtime_sales_leadConvertDesktop/runtime_sales_leadConvertModalFooter/lightningButton:submitConvert/auraHtml:privateButton'][tag='BUTTON'][type='button']",
        browserUrl: "freshworks--uat.sandbox.lightning.force.com/lightning/r/Lead/00QDG00000EaDCK2A3/view",
        displayName: "Convert(1)",
        cvTextArgument: "Convert"
    };

    // Application Target Information
    static readonly CHROME_APPLICATION = {
        selector: "html[app='chrome.exe'][title='jBuzz']",
        url: "chrome://newtab/",
        browserType: "Chrome"
    };

    static readonly SALESFORCE_HOME_APPLICATION = {
        selector: "html[app='chrome.exe'][title='Home | Salesforce']",
        url: "https://freshworks--uat.sandbox.lightning.force.com/lightning/page/home",
        browserType: "Chrome"
    };

    static readonly SALESFORCE_LEADS_APPLICATION = {
        selector: "html[app='chrome.exe'][title='Recently Viewed | Leads | Salesforce']",
        url: "https://freshworks--uat.sandbox.lightning.force.com/lightning/o/Lead/list?filterName=__Recent",
        browserType: "Chrome"
    };

    static readonly SALESFORCE_LEAD_DETAIL_APPLICATION = {
        selector: "html[app='chrome.exe'][title='Demo_01 | Lead | Salesforce']",
        url: "https://freshworks--uat.sandbox.lightning.force.com/lightning/r/Lead/00QDG00000EaDCK2A3/view",
        browserType: "Chrome"
    };

    // Scope Identifiers
    static readonly LOGIN_SCOPE_GUID = "2692e933-aae5-4fb5-9fab-ad55d93b255b";
    static readonly LEAD_CREATION_SCOPE_GUID = "21f01509-69e7-4a22-8c2b-50b3b3d4fa36";
    static readonly LEAD_CONVERSION_SCOPE_GUID = "80bcfb18-4911-468d-846b-6e5a2ca48b12";

    // URLs
    static readonly SALESFORCE_LOGIN_URL = "https://freshworks--uat.sandbox.my.salesforce.com/";
    static readonly LOGIN_USERNAME = "tracy.berry@freshworks.com.uat";
    static readonly LOGIN_PASSWORD = "Test@12345";

    // Keyboard Shortcuts
    static readonly ENTER_SHORTCUT = "[d(hk)][k(enter)][u(hk)]";

    // Wait and Interaction Settings
    static readonly INTERACTION_MODE_HARDWARE = "HardwareEvents";
    static readonly INTERACTION_MODE_SIMULATE = "Simulate";
    static readonly INTERACTION_MODE_DEBUGGER_API = "DebuggerApi";

    // Click Types
    static readonly CLICK_TYPE_SINGLE = "Single";
    static readonly MOUSE_BUTTON_LEFT = "Left";

    // Scroll Settings
    static readonly SCROLL_DIRECTION_DOWN = "Down";
    static readonly SCROLL_MOVEMENT_UNITS = 10;

    // Delay Settings
    static readonly LOGIN_DELAY_AFTER = 10;

    // Element References (GUIDs from original XAML)
    static readonly REFERENCES = {
        ADDRESS_BAR: "bd_HiFDTo0OcjdvKlC_SEA/pZ-bkdoV0UmP2UsYvCtZIA",
        FRESHWORKS_CRM: "bd_HiFDTo0OcjdvKlC_SEA/oS5Sb4kPjUmIdmu7OPmE2w",
        DEMO_01_LEAD: "bd_HiFDTo0OcjdvKlC_SEA/AW3QtrE2FkOJ25VOeCHHkA",
        CONVERT_BUTTON: "bd_HiFDTo0OcjdvKlC_SEA/YuJnrAN-70eK3wCeZ0VMSA",
        CONVERT_SUBMIT: "bd_HiFDTo0OcjdvKlC_SEA/ky-ENdL_UkCm8lo851mmAQ"
    };

    // Element GUIDs
    static readonly ELEMENT_GUIDS = {
        ADDRESS_BAR: "8bf030a0-9283-4629-9c67-709cc9a8eaba",
        FRESHWORKS_CRM: "b8d32a20-a241-4384-bb10-2fc2bff53bed",
        DEMO_01_LEAD: "5c6fc1c8-8e9c-4272-8b44-6c65249e5b1b",
        CONVERT_BUTTON: "e6ac0fc3-c065-4d16-8be0-6f3dae3ba231",
        CONVERT_SUBMIT: "89e09a0d-9a6b-4908-bed3-bb2137c8d45d"
    };

    // Content Hashes
    static readonly CONTENT_HASHES = {
        LOGIN_PAGE: "vhRciGTcsEaKtT0qdtToFA",
        SALESFORCE_HOME: "9IVeHzQllEGLUaTFEOdJEQ",
        SALESFORCE_LEADS: "gGRwhAjTt02dXv7UNYVXiA"
    };

    // CV Screen IDs
    static readonly CV_SCREEN_IDS = {
        ADDRESS_BAR: "dbdb0d1c-f3a9-4fb2-a09d-1094b792d816",
        FRESHWORKS_CRM: "7da6b314-80ec-43ea-abf3-95735647c12d",
        DEMO_01_LEAD: "f24d9b66-fd8a-428e-a0a0-ab7e122285fc",
        CONVERT_BUTTON: "5644c35c-ed79-47bc-82a9-e05a18e4dadd",
        CONVERT_SUBMIT: "791aa4f6-18d0-4487-9585-ede0b569433b"
    };

    // Design Time Rectangles
    static readonly DESIGN_TIME_RECTANGLES = {
        ADDRESS_BAR: "246, 87, 1130, 37",
        FRESHWORKS_CRM: "452, 352, 125, 48",
        DEMO_01_LEAD: "175, 598, 80, 26",
        CONVERT_BUTTON: "1355, 377, 120, 47",
        CONVERT_SUBMIT: "1595, 846, 120, 47"
    };

    // CV Element Areas
    static readonly CV_ELEMENT_AREAS = {
        ADDRESS_BAR: "183, 78, 1303, 52",
        FRESHWORKS_CRM: "532, 365, 30, 27",
        CONVERT_BUTTON: "1354, 376, 122, 50",
        CONVERT_SUBMIT: "1593, 845, 125, 51"
    };

    // CV Text Areas
    static readonly CV_TEXT_AREAS = {
        FRESHWORKS_CRM: "468, 366, 52, 19",
        DEMO_01_LEAD: "174, 602, 81, 22",
        CONVERT_BUTTON: "1379, 392, 72, 18",
        CONVERT_SUBMIT: "1619, 861, 73, 18"
    };
}
