# Practice Test Login - Revised QA Test Plan

## Application Overview

Application: https://practicetestautomation.com/practice-test-login/. Status legend: **Observed** means verified in Chromium during this review. **Unverified requirement** means it was not verified and must not be treated as an application requirement. The plan avoids assumed session protection or authentication enforcement.

## Test Scenarios

### 1. Positive and negative login

**Seed:** `tests/seed.spec.ts`

#### 1.1. 1. Valid credentials login through Submit

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open the login page in a fresh browser session; Username and Password are empty.
    - expect: Both fields and the Submit button are visible.
  2. Test Data: Username = `student`; Password = `Password123`.
    - expect: The entered values are displayed in the fields; Password123 is masked.
  3. Test Steps: Enter the test data and click Submit.
    - expect: The URL changes to a URL containing `/logged-in-successfully/`.
    - expect: The `Logged In Successfully` heading is visible.
    - expect: The `Log out` link is visible.
    - expect: Status: Observed.

#### 1.2. 2. Invalid username with valid password

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open a fresh login page.
    - expect: The form is visible and both fields are empty.
  2. Test Data: Username = `incorrectUser`; Password = `Password123`.
    - expect: The test data is entered without changing the other page state.
  3. Test Steps: Enter the test data and click Submit.
    - expect: The URL remains `/practice-test-login/`.
    - expect: The exact text `Your username is invalid!` is displayed.
    - expect: The `Logged In Successfully` heading and `Log out` link are absent.
    - expect: Status: Observed.

#### 1.3. 3. Valid username with invalid password

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open a fresh login page.
    - expect: The form is visible and both fields are empty.
  2. Test Data: Username = `student`; Password = `incorrectPassword`.
    - expect: The test data is entered without changing the page state.
  3. Test Steps: Enter the test data and click Submit.
    - expect: The URL remains `/practice-test-login/`.
    - expect: The exact text `Your password is invalid!` is displayed.
    - expect: The success heading and `Log out` link are absent.
    - expect: Status: Observed.

#### 1.4. 4. Both credentials empty

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open a fresh login page and leave both fields empty.
    - expect: No value is entered in Username or Password.
  2. Test Data: Username = empty; Password = empty.
    - expect: The data state is unambiguous.
  3. Test Steps: Click Submit.
    - expect: No success page is opened.
    - expect: The page remains on `/practice-test-login/`.
    - expect: The exact text `Your username is invalid!` is displayed.
    - expect: Status: Observed for Chromium.

#### 1.5. 5. Empty username with valid password

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open a fresh login page.
    - expect: Both fields are empty before test data entry.
  2. Test Data: Username = empty; Password = `Password123`.
    - expect: Username remains empty and Password contains the valid value.
  3. Test Steps: Enter Password123, leave Username empty, and click Submit.
    - expect: The URL remains `/practice-test-login/`.
    - expect: The exact text `Your username is invalid!` is displayed.
    - expect: The success heading and `Log out` link are absent.
    - expect: Status: Observed.

#### 1.6. 6. Valid username with empty password

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open a fresh login page.
    - expect: Both fields are empty before test data entry.
  2. Test Data: Username = `student`; Password = empty.
    - expect: Username contains the valid value and Password remains empty.
  3. Test Steps: Enter student, leave Password empty, and click Submit.
    - expect: The URL remains `/practice-test-login/`.
    - expect: The exact text `Your password is invalid!` is displayed.
    - expect: The success heading and `Log out` link are absent.
    - expect: Status: Observed.

#### 1.7. 7. Username with leading and trailing whitespace

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open a fresh login page.
    - expect: Both fields are empty before test data entry.
  2. Test Data: Username = ` student `, including one leading and one trailing space; Password = `Password123`.
    - expect: The Username field retains the entered spaces and Password remains valid.
  3. Test Steps: Enter the test data and click Submit.
    - expect: The URL remains `/practice-test-login/`.
    - expect: The exact text `Your username is invalid!` is displayed.
    - expect: No success heading or `Log out` link appears.
    - expect: Status: Observed.

#### 1.8. 8. Password with leading and trailing whitespace

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open a fresh login page.
    - expect: Both fields are empty before test data entry.
  2. Test Data: Username = `student`; Password = ` Password123 `, including one leading and one trailing space.
    - expect: The Username remains valid and the Password field retains the entered spaces.
  3. Test Steps: Enter the test data and click Submit.
    - expect: The URL remains `/practice-test-login/`.
    - expect: The exact text `Your password is invalid!` is displayed.
    - expect: No success heading or `Log out` link appears.
    - expect: Status: Observed.

#### 1.9. 9. Username case sensitivity

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open a fresh login page.
    - expect: Both fields are empty before test data entry.
  2. Test Data: Username = `Student`; Password = `Password123`.
    - expect: The test data is entered exactly as specified.
  3. Test Steps: Enter the test data and click Submit.
    - expect: The URL remains `/practice-test-login/`.
    - expect: The exact text `Your username is invalid!` is displayed.
    - expect: No success heading or `Log out` link appears.
    - expect: Status: Observed.

#### 1.10. 10. Password case sensitivity

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open a fresh login page.
    - expect: Both fields are empty before test data entry.
  2. Test Data: Username = `student`; Password = `password123`.
    - expect: The test data is entered exactly as specified.
  3. Test Steps: Enter the test data and click Submit.
    - expect: The URL remains `/practice-test-login/`.
    - expect: The exact text `Your password is invalid!` is displayed.
    - expect: No success heading or `Log out` link appears.
    - expect: Status: Observed.

### 2. Boundary and field behavior

**Seed:** `tests/seed.spec.ts`

#### 2.1. 11. Password field masking

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open a fresh login page.
    - expect: The Password field is visible.
  2. Test Data: Password = `Password123`.
    - expect: The Password field contains the entered value.
  3. Test Steps: Enter Password123 and inspect the field and DOM.
    - expect: The Password input has `type="password"`.
    - expect: Password123 is masked in the rendered field.
    - expect: Status: Observed.

#### 2.2. 12. Enter key submission from Username

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open a fresh login page.
    - expect: Both fields are empty and the Username field can receive focus.
  2. Test Data: Username = `student`; Password = `Password123`.
    - expect: Both values are present in their fields.
  3. Test Steps: Place focus in Username and press Enter.
    - expect: Observed in Chromium: pressing Enter does not navigate to `/logged-in-successfully/`; the login page remains displayed.
    - expect: Observed in Chromium: `Your username is invalid!` is displayed despite the exact valid values.
    - expect: Status: Observed behavior, not a stated requirement.

#### 2.3. 13. Enter key submission from Password

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Open a fresh login page.
    - expect: Both fields are empty and the Password field can receive focus.
  2. Test Data: Username = `student`; Password = `Password123`.
    - expect: Both values are present in their fields.
  3. Test Steps: Place focus in Password and press Enter.
    - expect: Observed in Chromium: pressing Enter does not navigate to `/logged-in-successfully/`; the login page remains displayed.
    - expect: Observed in Chromium: `Your username is invalid!` is displayed despite the exact valid values.
    - expect: Status: Observed behavior, not a stated requirement.

#### 2.4. 14. Logout link behavior

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Start from the success page at `/logged-in-successfully/`.
    - expect: The `Log out` link is visible and has an exact target of `/practice-test-login/`.
  2. Test Data: No additional credentials.
    - expect: No form input is required for this navigation check.
  3. Test Steps: Click `Log out`.
    - expect: The browser navigates to `/practice-test-login/`.
    - expect: Both Username and Password fields are empty.
    - expect: The login page also displays `Your username is invalid!`.
    - expect: No success heading or `Log out` link is present on the returned page.
    - expect: Status: Observed. Session expiration or server-side logout is not established.

#### 2.5. 15. Direct success URL and browser history

**File:** `test-plan/practice-test-login-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser session with no successful login, then open the success URL directly.
    - expect: The browser can perform a direct navigation attempt.
  2. Test Data: URL = `https://practicetestautomation.com/logged-in-successfully/`.
    - expect: The exact URL is ready for navigation.
  3. Test Steps: Navigate directly to the success URL, then use browser Back and Forward where a prior page exists.
    - expect: Direct navigation to the URL displays the `Logged In Successfully` heading and `Log out` link in the observed browser state.
    - expect: Back or Forward may return to a previous login or success page, but no authentication-protection behavior is assumed.
    - expect: No claim is made about server-side sessions, authorization, or token security.
    - expect: Status: Direct success URL access is observed. Authentication protection and session management are unverified requirements.
