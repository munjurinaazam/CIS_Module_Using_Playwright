
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage/login'

test('test', async ({ page }) => {
  const Login = new LoginPage(page)

  await Login.gotoLoginPage()
  await Login.login('2145', '12345678')
});
