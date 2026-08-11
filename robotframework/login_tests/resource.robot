*** Settings ***
Documentation     A resource file with reusable keywords and variables.
...
...               The system specific keywords created here form our own
...               domain specific language. They utilize keywords provided
...               by the imported SeleniumLibrary.
Library           SeleniumLibrary

*** Variables ***
${SERVER}         file:///D:/All-Project/qa-practice-lab/index.html
${BROWSER}        Firefox
${DELAY}          0
${VALID USER}     tester@qa.lab
${VALID PASSWORD}    Test@1234
${LOGIN URL}      file:///D:/All-Project/qa-practice-lab/index.html
${WELCOME URL}    file:///D:/All-Project/qa-practice-lab/dashboard.html
${ERROR URL}      file:///D:/All-Project/qa-practice-lab/index.html

*** Keywords ***
Open Browser To Login Page
    Open Browser    ${LOGIN URL}    ${BROWSER}
    Maximize Browser Window
    Set Selenium Speed    ${DELAY}
    Execute Javascript    localStorage.clear(); sessionStorage.clear();
    Go To    ${LOGIN URL}
    Login Page Should Be Open

Login Page Should Be Open
    Title Should Be    เข้าสู่ระบบ | QA Practice Lab

Go To Login Page
    Go To    ${LOGIN URL}
    Login Page Should Be Open

Input Username
    [Arguments]    ${username}
    Input Text    email    ${username}

Input Password
    [Arguments]    ${password}
    Input Text    password    ${password}

Submit Credentials
    Click Button    submit-btn

Welcome Page Should Be Open
    Wait Until Location Is    ${WELCOME URL}    timeout=15s
    Title Should Be    แดชบอร์ด | QA Practice Lab

Login Should Have Failed
    Wait Until Keyword Succeeds    15s    500ms    Login Error Should Be Visible

Login Error Should Be Visible
    Location Should Be    ${ERROR URL}
    Title Should Be    เข้าสู่ระบบ | QA Practice Lab
    ${alert}=    Run Keyword And Return Status    Element Should Be Visible    css:[data-testid="alert-banner"]:not(.hidden)
    ${email_err}=    Run Keyword And Return Status    Element Should Be Visible    css:[data-testid="email-error"]:not(.hidden)
    ${pass_err}=    Run Keyword And Return Status    Element Should Be Visible    css:[data-testid="password-error"]:not(.hidden)
    Should Be True    ${alert} or ${email_err} or ${pass_err}