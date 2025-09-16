/**
 * UiPath XAML Object Repository for TC01uipath.xaml
 * Contains all selectors, XPaths, and locators extracted from the UiPath workflow
 * 
 * Note: All selectors are extracted exactly as they appear in the original XAML
 * These selectors are specific to UiPath automation framework
 */

export const UiPathObjectRepository = {
  // ========================================================================
  // BROWSER TARGET APP CONFIGURATIONS
  // ========================================================================
  BrowserTargets: {
    // Phase 1: Initial Setup - Chrome jBuzz
    initialSetup: {
      area: "-11, -11, 1942, 1042",
      browserType: "Chrome",
      contentHash: "TMNEdLH-TE6C-OFQI_FDTg",
      iconBase64: "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMMSURBVEhL7ZTLTxNRFMb9KwSfwcQYN8aNLCRxp3GjcVFEhGhAxCBKNETjggQhoNCHQAVtJCRFXgKRtoAIQivvAiItYIUChbZpbEvFPqSl7xm/zrSFJpKSGHf9cnIzc+7jd+45Z2Yf+Z8VA0RVDBBVMUBUBQHLuo3CekkhX1LaNLTl8tBOm8NZ0jgoX9GTJEE5iO4JZSFfjGXPmofEslWf30/5yZ7JJTjD1iKZM5o3NUYLQRJBwKzKkMUWXHjM388o15lstLO+TxbHKL9e2k4QQUBDv/wWSwC7Wtx6JJWN0WZ3YqJxIODPZHXQxu2Q2hwuhWZ9GwDhlGbxbBiA14tP3p64WXUohaUzWcOXoEaImF8znszg5nK78LLl9pgs9nXKTFa7P3Cz4MqIGjTtACxp9en52YMdd9hllwYldaTfS6/ZFkEg0sPX2L9+O+5xu+IYZbTFM5jjCm0UACa9CwWOsSv9oqfcOlZVbYlKIQSDylX4EuSn6RXkcEFryuaIEnN5GoMZedesm8O1gf4KsBKET9jTcDq75vwjfnnLME4ZnlPjaE772MNXPcgsFmPktI0dTWVbNp23OaKz99+EShUhAMJBEfy+mfhkJhpAPKM6cJWZ//qj2+v1+nxncng5FZ04MYMpOPegjr7HxIL2+I3KfF4vngFIytsFAC+rbfSlcEK2/ONyQVPiXZ7H50spbk3Kq3V56LwTZS3DCWmcDZsDgGPpFclF71D/gymsTJbA4XJjBQAJaS/gZ1D2vHkoFDRuQBBoW3QL8nAqq3r0mwaRokGlgULRInCnyvfjP612sUyFtCBR1cLJL0pdOOTP8tWAP2Sd44s7AJTsTveawex0B0OmxghZ7U60Nqrnpq7l8frQjgBgIxoUHkzhw8QDWjawIaSIIu8mr89fI5ocmVNbNremFgOB49PtnVpSG8yCke9F9RJQR+bVjf1yTPVNLwe3UdoTANsGvqrkKj3K0y1VAoPW/DChdLg8syp9l3QRESjURvxvUDbUEiuDO/cI+BfFAFEVA0RVDBBFJPkHUlwst/8y5MQAAAAASUVORK5CYII=",
      informativeScreenshot: "7bd844375ff8b434615213a624ccf3f6.png",
      reference: "bd_HiFDTo0OcjdvKlC_SEA/QWUWgj60TEuUtQQYRVqXvQ",
      selector: "<html app='chrome.exe' title='jBuzz' />",
      url: "chrome://newtab/",
      version: "V2"
    },

    // Phase 2: Tracy Berry Login - Chrome jBuzz
    tracyBerryLogin: {
      area: "-11, -11, 1942, 1042",
      browserType: "Chrome",
      contentHash: "vhRciGTcsEaKtT0qdtToFA",
      iconBase64: "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMMSURBVEhL7ZTLTxNRFMb9KwSfwcQYN8aNLCRxp3GjcVFEhGhAxCBKNETjggQhoNCHQAVtJCRFXgKRtoAIQivvAiItYIUChbZpbEvFPqSl7xm/zrSFJpKSGHf9cnIzc+7jd+45Z2Yf+Z8VA0RVDBBVMUBUBQHLuo3CekkhX1LaNLTl8tBOm8NZ0jgoX9GTJEE5iO4JZSFfjGXPmofEslWf30/5yZ7JJTjD1iKZM5o3NUYLQRJBwKzKkMUWXHjM388o15lstLO+TxbHKL9e2k4QQUBDv/wWSwC7Wtx6JJWN0WZ3YqJxIODPZHXQxu2Q2hwuhWZ9GwDhlGbxbBiA14tP3p64WXUohaUzWcOXoEaImF8znszg5nK78LLl9pgs9nXKTFa7P3Cz4MqIGjTtACxp9en52YMdd9hllwYldaTfS6/ZFkEg0sPX2L9+O+5xu+IYZbTFM5jjCm0UACa9CwWOsSv9oqfcOlZVbYlKIQSDylX4EuSn6RXkcEFryuaIEnN5GoMZedesm8O1gf4KsBKET9jTcDq75vwjfnnLME4ZnlPjaE772MNXPcgsFmPktI0dTWVbNp23OaKz99+EShUhAMJBEfy+mfhkJhpAPKM6cJWZ//qj2+v1+nxncng5FZ04MYMpOPegjr7HxIL2+I3KfF4vngFIytsFAC+rbfSlcEK2/ONyQVPiXZ7H50spbk3Kq3V56LwTZS3DCWmcDZsDgGPpFclF71D/gymsTJbA4XJjBQAJaS/gZ1D2vHkoFDRuQBBoW3QL8nAqq3r0mwaRokGlgULRInCnyvfjP612sUyFtCBR1cLJL0pdOOTP8tWAP2Sd44s7AJTsTveawex0B0OmxghZ7U60Nqrnpq7l8frQjgBgIxoUHkzhw8QDWjawIaSIIu8mr89fI5ocmVNbNremFgOB49PtnVpSG8yCke9F9RJQR+bVjf1yTPVNLwe3UdoTANsGvqrkKj3K0y1VAoPW/DChdLg8syp9l3QRESjURvxvUDbUEiuDO/cI+BfFAFEVA0RVDBBFJPkHUlwst/8y5MQAAAAASUVORK5CYII=",
      informativeScreenshot: "8cef88f980e819cb43a25cb1584c178f.png",
      reference: "bd_HiFDTo0OcjdvKlC_SEA/L3RwQcuOhUWQyfhD5H-0nA",
      selector: "<html app='chrome.exe' title='jBuzz' />",
      url: "chrome://newtab/",
      version: "V2"
    },

    // Phase 3: Send Request - Chrome Salesforce Home
    sendRequest: {
      area: "-11, -11, 1942, 1042",
      browserType: "Chrome",
      contentHash: "8-Lww1uX3USChnq5QjdlOw",
      iconBase64: "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAAFiUAABYlAUlSJPAAAAJGSURBVFhH7ZZBSBRRGMdHYolFJCJEJEQkJERCPISHCAlP0qGT5w7RwUNIhESEiAfxGJ46ONIpwmOIiHiQiAiRiOgUb6JTePLQIUQ6TL//25ndt85jXGmc7eDht2/3zbfv+79vvu+9L4jjuKOdnAv4fwUEq+ZCsBp1wmW4BFXN+Wz/hYwAHMkxDs0I431YgHl+TzHe0LNmu6gfrkEfNl1BGJ1KZJOA2q7NAIs9hm8QNzB/GL/CDAzCTZiFDfgMb+ERjEKnu24exwREPfASHMcZDhDzjvHLsfmUXbgHen1d0JugaGWiUxfAw4ssTJjNId99C58GCXwA0/CCNcFG7jawyUYuuQKUbOvgW7AoDCzCdbAiXAEKP+H1/rFoXkG/T8DvxKAMnkHFFXAFlM0+4+IJ7evotQKUFPxQaX2oG5TD3USADf8y/EoelMWTgA8dPiqXI+dBWcxIAPUffXImy2RcAqokRDt2/wO/3Qgw3HJeg7PmKVTSV/AzmSwJ84axzxYAXyqgCvAYFo35zrgEw+m1nZbhMHysGRVIaHS3vMbxCuNzmASVfPNlpAm4hSHGBd0Hob3YuP2MDjj1GDpp865jexqqs5kAdUJSvAd+Bw32YQt2QD3Ce5gDdVRV15mPuoD6hKIRqv+jRGp3+kn9gRJqDIZATvU6vbv1kRHgwiLqZLSbbJXUzo5NGIeK7/+tkC+ATCWR1KjcAXU126BkXYOHoPd7YpjzyBWQghOVqsJ6FVF0vzaT1fO1FOY8WhJwlpwLaLOAuOMveA1Of+TuOKQAAAAASUVORK5CYII=",
      informativeScreenshot: "492298df39eb8f06b83515478fae8b53.jpg",
      reference: "bd_HiFDTo0OcjdvKlC_SEA/fmkO_mJi_kGiu3E0Un8bpA",
      selector: "<html app='chrome.exe' title='Home | Salesforce' />",
      url: "https://freshworks--uat.sandbox.lightning.force.com/lightning/page/home",
      version: "V2"
    },

    // Phase 4: Login2 - Second User Login
    secondUserLogin: {
      area: "-11, -11, 1942, 1042",
      browserType: "Chrome",
      contentHash: "5DtruwiMvEaTNUmIxX8vLw",
      iconBase64: "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAAFiUAABYlAUlSJPAAAAJGSURBVFhH7ZZBSBRRGMdHYolFJCJEJEQkJERCPISHCAlP0qGT5w7RwUNIhESEiAfxGJ46ONIpwmOIiHiQiAiRiOgUb6JTePLQIUQ6TL//25ndt85jXGmc7eDht2/3zbfv+79vvu+9L4jjuKOdnAv4fwUEq+ZCsBp1wmW4BFXN+Wz/hYwAHMkxDs0I431YgHl+TzHe0LNmu6gfrkEfNl1BGJ1KZJOA2q7NAIs9hm8QNzB/GL/CDAzCTZiFDfgMb+ERjEKnu24exwREPfASHMcZDhDzjvHLsfmUXbgHen1d0JugaGWiUxfAw4ssTJjNId99C58GCXwA0/CCNcFG7jawyUYuuQKUbOvgW7AoDCzCdbAiXAEKP+H1/rFoXkG/T8DvxKAMnkHFFXAFlM0+4+IJ7evotQKUFPxQaX2oG5TD3USADf8y/EoelMWTgA8dPiqXI+dBWcxIAPUffXImy2RcAqokRDt2/wO/3Qgw3HJeg7PmKVTSV/AzmSwJ84axzxYAXyqgCvAYFo35zrgEw+m1nZbhMHysGRVIaHS3vMbxCuNzmASVfPNlpAm4hSHGBd0Hob3YuP2MDjj1GDpp865jexqqs5kAdUJSvAd+Bw32YQt2QD3Ce5gDdVRV15mPuoD6hKIRqv+jRGp3+kn9gRJqDIZATvU6vbv1kRHgwiLqZLSbbJXUzo5NGIeK7/+tkC+ATCWR1KjcAXU126BkXYOHoPd7YpjzyBWQQghOVqsJ6FVF0vzaT1fO1FOY8WhJwlpwLaLOAuOMveA1Of+TuOKQAAAAASUVORK5CYII=",
      informativeScreenshot: "026d9b1f48b9d4c4e60914aa06b56d4d.jpg",
      reference: "bd_HiFDTo0OcjdvKlC_SEA/Yn0uhPkEaUSNYTyX4Dul9Q",
      selector: "<html app='chrome.exe' title='Home | Salesforce' />",
      url: "https://freshworks--uat.sandbox.lightning.force.com/lightning/page/home",
      version: "V2"
    },

    // Phase 5: Accept Request - Approval Process
    acceptRequest: {
      area: "-11, -11, 1942, 1042",
      browserType: "Chrome",
      contentHash: "5DtruwiMvEaTNUmIxX8vLw",
      iconBase64: "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAAFiUAABYlAUlSJPAAAAJGSURBVFhH7ZZBSBRRGMdHYolFJCJEJEQkJERCPISHCAlP0qGT5w7RwUNIhESEiAfxGJ46ONIpwmOIiHiQiAiRiOgUb6JTePLQIUQ6TL//25ndt85jXGmc7eDht2/3zbfv+79vvu+9L4jjuKOdnAv4fwUEq+ZCsBp1wmW4BFXN+Wz/hYwAHMkxDs0I431YgHl+TzHe0LNmu6gfrkEfNl1BGJ1KZJOA2q7NAIs9hm8QNzB/GL/CDAzCTZiFDfgMb+ERjEKnu24exwREPfASHMcZDhDzjvHLsfmUXbgHen1d0JugaGWiUxfAw4ssTJjNId99C58GCXwA0/CCNcFG7jawyUYuuQKUbOvgW7AoDCzCdbAiXAEKP+H1/rFoXkG/T8DvxKAMnkHFFXAFlM0+4+IJ7evotQKUFPxQaX2oG5TD3USADf8y/EoelMWTgA8dPiqXI+dBWcxIAPUffXImy2RcAqokRDt2/wO/3Qgw3HJeg7PmKVTSV/AzmSwJ84axzxYAXyqgCvAYFo35zrgEw+m1nZbhMHysGRVIaHS3vMbxCuNzmASVfPNlpAm4hSHGBd0Hob3YuP2MDjj1GDpp865jexqqs5kAdUJSvAd+Bw32YQt2QD3Ce5gDdVRV15mPuoD6hKIRqv+jRGp3+kn9gRJqDIZATvU6vbv1kRHgwiLqZLSbbJXUzo5NGIeK7/+tkC+ATCWR1KjcAXU126BkXYOHoPd7YpjzyBWQghOVqsJ6FVF0vzaT1fO1FOY8WhJwlpwLaLOAuOMveA1Of+TuOKQAAAAASUVORK5CYII=",
      informativeScreenshot: "026d9b1f48b9d4c4e60914aa06b56d4d.jpg",
      reference: "bd_HiFDTo0OcjdvKlC_SEA/Yn0uhPkEaUSNYTyX4Dul9Q",
      selector: "<html app='chrome.exe' title='Home | Salesforce' />",
      url: "https://freshworks--uat.sandbox.lightning.force.com/lightning/page/home",
      version: "V2"
    },

    // Phase 6: Verify Request - Final Verification
    verifyRequest: {
      area: "-11, -11, 1942, 1042",
      browserType: "Chrome",
      contentHash: "dufU60uJ3E6mPzYw6Bec9A",
      iconBase64: "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAAFiUAABYlAUlSJPAAAAJGSURBVFhH7ZZBSBRRGMdHYolFJCJEJEQkJERCPISHCAlP0qGT5w7RwUNIhESEiAfxGJ46ONIpwmOIiHiQiAiRiOgUb6JTePLQIUQ6TL//25ndt85jXGmc7eDht2/3zbfv+79vvu+9L4jjuKOdnAv4fwUEq+ZCsBp1wmW4BFXN+Wz/hYwAHMkxDs0I431YgHl+TzHe0LNmu6gfrkEfNl1BGJ1KZJOA2q7NAIs9hm8QNzB/GL/CDAzCTZiFDfgMb+ERjEKnu24exwREPfASHMcZDhDzjvHLsfmUXbgHen1d0JugaGWiUxfAw4ssTJjNId99C58GCXwA0/CCNcFG7jawyUYuuQKUbOvgW7AoDCzCdbAiXAEKP+H1/rFoXkG/T8DvxKAMnkHFFXAFlM0+4+IJ7evotQKUFPxQaX2oG5TD3USADf8y/EoelMWTgA8dPiqXI+dBWcxIAPUffXImy2RcAqokRDt2/wO/3Qgw3HJeg7PmKVTSV/AzmSwJ84axzxYAXyqgCvAYFo35zrgEw+m1nZbhMHysGRVIaHS3vMbxCuNzmASVfPNlpAm4hSHGBd0Hob3YuP2MDjj1GDpp865jexqqs5kAdUJSvAd+Bw32YQt2QD3Ce5gDdVRV15mPuoD6hKIRqv+jRGp3+kn9gRJqDIZATvU6vbv1kRHgwiLqZLSbbJXUzo5NGIeK7/+tkC+ATCWR1KjcAXU126BkXYOHoPd7YpjzyBWQQghOVqsJ6FVF0vzaT1fO1FOY8WhJwlpwLaLOAuOMveA1Of+TuOKQAAAAASUVORK5CYII=",
      informativeScreenshot: "861c811d4c01cc5472cfb1bb72d4f037.jpg",
      reference: "bd_HiFDTo0OcjdvKlC_SEA/aNrBIy4u1k67RzJj3D0obA",
      selector: "<html app='chrome.exe' title='Home | Salesforce' />",
      url: "https://freshworks--uat.sandbox.lightning.force.com/lightning/page/home",
      version: "V2"
    }
  },

  // ========================================================================
  // UIPATH SPECIFIC SELECTORS (From XAML)
  // ========================================================================
  UiPathSelectors: {
    // HTML Application Selectors
    htmlSelectors: {
      chromeJBuzz: "<html app='chrome.exe' title='jBuzz' />",
      salesforceHome: "<html app='chrome.exe' title='Home | Salesforce' />"
    },

    // WebCtrl Selector for Accounts click (from NClick element)
    webCtrl: {
      accountsClick: "<webctrl aaname='Accounts' parentid='AppNavPanel' tag='A' />"
    }
  },

  // ========================================================================
  // APPLICATION CARD CONFIGURATIONS
  // ========================================================================
  ApplicationCardConfigs: {
    // Phase 1: AE User Access Approved
    aeUserAccess: {
      attachMode: "ByInstance",
      displayName: "Chrome jBuzz - Initial Setup",
      healingAgentBehavior: "Job",
      interactionMode: "DebuggerApi",
      scopeGuid: "86726eac-191a-4272-bb99-a1bcdf4a4e96",
      version: "V2"
    },

    // Phase 2: Tracy Berry Login
    tracyBerry: {
      attachMode: "ByInstance",
      displayName: "Chrome jBuzz - Tracy Berry Login",
      healingAgentBehavior: "Job",
      interactionMode: "DebuggerApi",
      scopeGuid: "2692e933-aae5-4fb5-9fab-ad55d93b255b",
      version: "V2"
    },

    // Phase 3: Send Request
    sendRequest: {
      attachMode: "ByInstance",
      displayName: "Chrome jBuzz - Send Request",
      healingAgentBehavior: "Job",
      interactionMode: "DebuggerApi",
      scopeGuid: "fd5157d6-65d6-412c-861e-de7a90454f15",
      version: "V2"
    },

    // Phase 4: Login2
    secondLogin: {
      attachMode: "ByInstance",
      displayName: "Chrome Login Salesforce - Second User",
      healingAgentBehavior: "Job",
      interactionMode: "DebuggerApi",
      scopeGuid: "5f30a9ee-680f-43a5-9997-2c0ee8068453",
      version: "V2"
    },

    // Phase 5: Accept Request
    acceptRequest: {
      attachMode: "ByInstance",
      displayName: "Chrome Home Salesforce - Accept Request",
      healingAgentBehavior: "Job",
      interactionMode: "DebuggerApi",
      scopeGuid: "d487da1d-226b-4cb3-aea2-8c6de7bd78c7",
      version: "V2"
    },

    // Phase 6: Verify Request
    verifyRequest: {
      attachMode: "ByInstance",
      displayName: "Chrome Test Account Salesforce - Verify Request",
      healingAgentBehavior: "Job",
      interactionMode: "DebuggerApi",
      scopeGuid: "d5b2d6e1-12e3-4e9d-8b05-99516a97745a",
      version: "V2"
    }
  },

  // ========================================================================
  // UIPATH ACTIVITY CONFIGURATIONS
  // ========================================================================
  UiPathActivities: {
    // NClick Configuration for Accounts button
    nClick: {
      accounts: {
        activateBefore: true,
        clickType: "Single",
        displayName: "Click 'Accounts'",
        healingAgentBehavior: "SameAsCard",
        interactionMode: "Simulate",
        keyModifiers: "None",
        mouseButton: "Left",
        scopeIdentifier: "d5b2d6e1-12e3-4e9d-8b05-99516a97745a",
        version: "V5",
        target: {
          clippingRegion: null,
          element: null,
          id: "c76a8c00-9f4c-4b17-8e0c-20a3f4a8f4e0",
          informativeScreenshot: "861c811d4c01cc5472cfb1bb72d4f037.jpg",
          selector: "<webctrl aaname='Accounts' parentid='AppNavPanel' tag='A' />"
        }
      }
    }
  },

  // ========================================================================
  // REFERENCE IDENTIFIERS (For UiPath Element References)
  // ========================================================================
  References: {
    // Browser application references
    browserReferences: {
      initialSetup: "bd_HiFDTo0OcjdvKlC_SEA/QWUWgj60TEuUtQQYRVqXvQ",
      tracyLogin: "bd_HiFDTo0OcjdvKlC_SEA/L3RwQcuOhUWQyfhD5H-0nA",
      sendRequest: "bd_HiFDTo0OcjdvKlC_SEA/fmkO_mJi_kGiu3E0Un8bpA",
      secondLogin: "bd_HiFDTo0OcjdvKlC_SEA/Yn0uhPkEaUSNYTyX4Dul9Q",
      acceptRequest: "bd_HiFDTo0OcjdvKlC_SEA/Yn0uhPkEaUSNYTyX4Dul9Q",
      verifyRequest: "bd_HiFDTo0OcjdvKlC_SEA/aNrBIy4u1k67RzJj3D0obA"
    }
  },

  // ========================================================================
  // INFORMATIVE SCREENSHOTS (For UiPath Visual Recognition)
  // ========================================================================
  InformativeScreenshots: {
    initialSetup: "7bd844375ff8b434615213a624ccf3f6.png",
    tracyLogin: "8cef88f980e819cb43a25cb1584c178f.png",
    sendRequest: "492298df39eb8f06b83515478fae8b53.jpg",
    secondLogin: "026d9b1f48b9d4c4e60914aa06b56d4d.jpg",
    acceptRequest: "026d9b1f48b9d4c4e60914aa06b56d4d.jpg",
    verifyRequest: "861c811d4c01cc5472cfb1bb72d4f037.jpg",
    accountsClick: "861c811d4c01cc5472cfb1bb72d4f037.jpg"
  },

  // ========================================================================
  // CONTENT HASHES (For UiPath Browser State Verification)
  // ========================================================================
  ContentHashes: {
    initialSetup: "TMNEdLH-TE6C-OFQI_FDTg",
    tracyLogin: "vhRciGTcsEaKtT0qdtToFA",
    sendRequest: "8-Lww1uX3USChnq5QjdlOw",
    secondLogin: "5DtruwiMvEaTNUmIxX8vLw",
    acceptRequest: "5DtruwiMvEaTNUmIxX8vLw",
    verifyRequest: "dufU60uJ3E6mPzYw6Bec9A"
  },

  // ========================================================================
  // SCOPE GUIDS (UiPath Unique Identifiers)
  // ========================================================================
  ScopeGuids: {
    aeUserAccess: "86726eac-191a-4272-bb99-a1bcdf4a4e96",
    tracyBerry: "2692e933-aae5-4fb5-9fab-ad55d93b255b",
    sendRequest: "fd5157d6-65d6-412c-861e-de7a90454f15",
    secondLogin: "5f30a9ee-680f-43a5-9997-2c0ee8068453",
    acceptRequest: "d487da1d-226b-4cb3-aea2-8c6de7bd78c7",
    verifyRequest: "d5b2d6e1-12e3-4e9d-8b05-99516a97745a"
  },

  // ========================================================================
  // WORKFLOW IDENTIFIERS (UiPath ViewState IDs)
  // ========================================================================
  WorkflowIds: {
    mainSequence: "Sequence_1",
    commentOuts: {
      phase1: "CommentOut_1",
      phase2: "CommentOut_2",
      phase3: "CommentOut_3",
      phase4: "CommentOut_4",
      phase5: "CommentOut_5",
      phase6: "CommentOut_6"
    },
    applicationCards: {
      ae: "NApplicationCard_AE",
      tracy: "NApplicationCard_Tracy",
      sendRequest: "NApplicationCard_SendRequest",
      login2: "NApplicationCard_Login2",
      acceptRequest: "NApplicationCard_AcceptRequest",
      verifyRequest: "NApplicationCard_VerifyRequest"
    },
    sequences: {
      ae: "Sequence_AE",
      tracy: "Sequence_Tracy",
      sendRequest: "Sequence_SendRequest",
      login2: "Sequence_Login2",
      acceptRequest: "Sequence_AcceptRequest",
      verifyRequest: "Sequence_VerifyRequest"
    },
    clicks: {
      accountsClick: "NClick_1"
    }
  },

  // ========================================================================
  // URL CONFIGURATIONS
  // ========================================================================
  UrlConfigurations: {
    initialTab: "chrome://newtab/",
    salesforceHome: "https://freshworks--uat.sandbox.lightning.force.com/lightning/page/home"
  },

  // ========================================================================
  // BROWSER CONFIGURATIONS
  // ========================================================================
  BrowserConfigurations: {
    browserType: "Chrome",
    area: "-11, -11, 1942, 1042",
    version: "V2",
    interactionMode: "DebuggerApi",
    healingAgentBehavior: "Job"
  },

  // ========================================================================
  // PHASE INFORMATION (Workflow Structure)
  // ========================================================================
  PhaseInformation: {
    phase1: {
      displayName: "Phase 1: AE User Access Approved - Initial Setup",
      description: "Initial browser setup and Chrome jBuzz configuration"
    },
    phase2: {
      displayName: "Phase 2: Tracy Berry Login",
      description: "First user login process and authentication"
    },
    phase3: {
      displayName: "Phase 3: Send Reassignment Request",
      description: "Account navigation and reassignment request activities"
    },
    phase4: {
      displayName: "Phase 4: Second User Login (Approver)",
      description: "Second user login and approver authentication"
    },
    phase5: {
      displayName: "Phase 5: Accept/Approve Request",
      description: "User impersonation and approval process"
    },
    phase6: {
      displayName: "Phase 6: Verify Request Completion",
      description: "Final verification of account ownership change"
    }
  }
};

// ========================================================================
// UIPATH UTILITY FUNCTIONS
// ========================================================================
export const UiPathUtils = {
  /**
   * Get browser target configuration by phase
   * @param phase - Phase identifier (phase1, phase2, etc.)
   * @returns Browser target configuration
   */
  getBrowserTarget: (phase: string) => {
    const phaseMap: Record<string, string> = {
      'phase1': 'initialSetup',
      'phase2': 'tracyBerryLogin',
      'phase3': 'sendRequest',
      'phase4': 'secondUserLogin',
      'phase5': 'acceptRequest',
      'phase6': 'verifyRequest'
    };
    
    const targetKey = phaseMap[phase];
    return targetKey ? UiPathObjectRepository.BrowserTargets[targetKey as keyof typeof UiPathObjectRepository.BrowserTargets] : null;
  },

  /**
   * Get application card configuration by phase
   * @param phase - Phase identifier
   * @returns Application card configuration
   */
  getApplicationCardConfig: (phase: string) => {
    const configMap: Record<string, string> = {
      'phase1': 'aeUserAccess',
      'phase2': 'tracyBerry',
      'phase3': 'sendRequest',
      'phase4': 'secondLogin',
      'phase5': 'acceptRequest',
      'phase6': 'verifyRequest'
    };
    
    const configKey = configMap[phase];
    return configKey ? UiPathObjectRepository.ApplicationCardConfigs[configKey as keyof typeof UiPathObjectRepository.ApplicationCardConfigs] : null;
  },

  /**
   * Get scope GUID by phase
   * @param phase - Phase identifier
   * @returns Scope GUID string
   */
  getScopeGuid: (phase: string) => {
    const guidMap: Record<string, keyof typeof UiPathObjectRepository.ScopeGuids> = {
      'phase1': 'aeUserAccess',
      'phase2': 'tracyBerry',
      'phase3': 'sendRequest',
      'phase4': 'secondLogin',
      'phase5': 'acceptRequest',
      'phase6': 'verifyRequest'
    };
    
    const guidKey = guidMap[phase];
    return guidKey ? UiPathObjectRepository.ScopeGuids[guidKey] : null;
  },

  /**
   * Validate UiPath selector format
   * @param selector - UiPath selector string
   * @returns Validation result
   */
  validateUiPathSelector: (selector: string) => {
    const issues: string[] = [];
    
    if (!selector.startsWith('<') || !selector.endsWith('>')) {
      issues.push('UiPath selector should be enclosed in angle brackets');
    }
    
    if (!selector.includes('webctrl') && !selector.includes('html')) {
      issues.push('UiPath selector should contain webctrl or html element');
    }
    
    return {
      isValid: issues.length === 0,
      issues
    };
  }
};

// Export default for easy importing
export default UiPathObjectRepository;
