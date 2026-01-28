// const { test, expect } = require('@playwright/test');
// const { LoginPage } = require('../../pages/LoginPage/login');
// const { ForgetPasswordPage } = require('../../pages/LoginPage/forgetpassword');
// const emailHelper = require('../../utils/emailHelper');

// test.describe('Forgot Password Flow', () => {
//   test('should successfully reset password via email link', async ({ page }) => {
//     const loginPage = new LoginPage(page);
//     const forgetPasswordPage = new ForgetPasswordPage(page);

//     const pfNo = '2145';
//     const newPassword = '12345678';

//     // 1. Go to Login Page
//     await forgetPasswordPage.gotoLoginPage();

//     // 2. Click Forgot Password
//     await forgetPasswordPage.clickForgotPassword();

//     // 3. Enter PF number and Submit
//     await forgetPasswordPage.submitEmailOrPf(pfNo);

//     // Wait for the email to be sent and processed
//     console.log('Waiting for reset email (15s)...');
//     await page.waitForTimeout(15000);

//     // 4. Retrieve reset link from email
//     const resetUrl = await emailHelper.getResetPasswordLink();
//     console.log(`Retrieved Reset URL: ${resetUrl}`);

//     // 5. Navigate to Reset Password Page
//     await forgetPasswordPage.gotoResetPasswordPage(resetUrl);

//     // 6. Reset Password
//     await forgetPasswordPage.resetPassword(pfNo, newPassword);

//     // 7. Click back to Sign In
//     await forgetPasswordPage.clickBackToSignIn();

//     // 8. Verify by logging in with new password
//     await loginPage.login(pfNo, newPassword);

//     // 9. Assert redirection to dashboard
//     await expect(page).toHaveURL(/.*dashboard/);
//   });
// });
