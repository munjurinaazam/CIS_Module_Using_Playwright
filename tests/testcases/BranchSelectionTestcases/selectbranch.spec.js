const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../../pages/LoginPage/login');
const { BranchSelectionPage } = require('../../../pages/BranchSelectionPage/branchselection');

test.describe('Branch Selection Flow', () => {
    test('Select branch and navigate to Fire underwriting', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const branchSelectionPage = new BranchSelectionPage(page);

        // Step 1: Login
        await loginPage.gotoLoginPage();
        await loginPage.login('2145', '12345678');

        // Step 2: Wait for Branch Selection page (NOT URL-based)
        await page.locator('ng-select[placeholder="Select Branch"]').waitFor({
            state: 'visible',
            timeout: 15000
        });

        // Step 3: Select Branch
        await branchSelectionPage.selectBranch('AHO');

        // Step 4: Navigate to Underwriting → Fire
        await branchSelectionPage.navigateToUnderwritingFire();

        // Step 5: Assertion
        await expect(page).toHaveURL(/fire/i);
    });
});
