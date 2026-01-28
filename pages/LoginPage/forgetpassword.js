// pages/LoginPage/forgetpassword.js

exports.ForgetPasswordPage = class ForgetPasswordPage {
  constructor(page) {
    this.page = page;

    // Login page elements
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot Password?' });

    // Forgot password request page elements
    this.emailOrPfInput = page.getByPlaceholder(' ');
    this.submitButton = page.getByRole('button', { name: 'Submit' });

    // Reset password page elements
    this.usernameInput = page.locator('input[name="username"]');
    this.newPasswordInput = page.locator('input[name="password"]');
    this.confirmPasswordInput = page.locator('input[name="confirmPassword"]');
    this.resetPasswordButton = page.getByRole('button', { name: 'Reset Password' });
    this.backToSignInLink = page.getByRole('link', { name: 'Back to Sign In' });
  }

  async gotoLoginPage() {
    await this.page.goto('https://cisqatest.green-delta.com/auth/login');
  }

  async clickForgotPassword() {
    await this.forgotPasswordLink.click();
  }

  async submitEmailOrPf(pfNo) {
    await this.emailOrPfInput.fill(pfNo);
    await this.submitButton.click();
  }

  async gotoResetPasswordPage(resetUrl) {
    await this.page.goto(resetUrl);
  }

  async resetPassword(pfNo, newPassword) {
    await this.usernameInput.fill(pfNo);
    await this.newPasswordInput.fill(newPassword);
    await this.confirmPasswordInput.fill(newPassword);
    await this.resetPasswordButton.click();
  }

  async clickBackToSignIn() {
    await this.backToSignInLink.click();
  }
};
