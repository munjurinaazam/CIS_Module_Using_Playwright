// import { test, expect } from '@playwright/test';
// import { LoginPage } from '../../../pages/LoginPage/login';
// import { PolicyListsPage } from '../../../pages/PolicyListsPage/policylistspage';

// test.describe('Policy Lists - Fire Module', () => {
//     let loginPage;
//     let policyListsPage;

//     test.beforeEach(async ({ page }) => {
//         loginPage = new LoginPage(page);
//         policyListsPage = new PolicyListsPage(page);

//         await loginPage.gotoLoginPage();
//         await loginPage.login('2145', '12345678');
//         await policyListsPage.navigateToFireModule();
//     });

//     test('Verify documents list or Add Fire document button visibility', async ({ page }) => {
//         const isEmpty = await policyListsPage.isDocumentListEmpty();
//         if (isEmpty) {
//             await expect(policyListsPage.addFireDocumentButton).toBeVisible();
//         } else {
//             // Check if at least one document exists in the grid
//             await expect(policyListsPage.documentListRow.first()).toBeVisible();
//         }
//     });

//     test('Filter by Document ID', async ({ page }) => {
//         // Search by a known document ID from the recorder: 910044
//         await policyListsPage.filters.searchByText('910044');
//         // In a real test, we would verify that the result matches the search.
//         // For now, we follow the recorded steps.
//     });

//     test('Filter by Doc Type - Policy', async ({ page }) => {
//         await policyListsPage.filters.filterByDocType('Policy');
//         // Verification steps would go here
//     });

//     test('Filter by Doc Status - Reject', async ({ page }) => {
//         await policyListsPage.filters.filterByDocStatus('Reject');
//         // Verification steps would go here
//     });

//     test('Filter by GNR', async ({ page }) => {
//         await policyListsPage.filters.filterByGNR('GNR');
//         // Verification steps would go here
//     });

//     test('Filter by Date Range and Apply', async ({ page }) => {
//         // Mocking date selection sequence based on recorder
//         await policyListsPage.filters.fromDateInput.click();
//         await page.getByRole('button', { name: '2026' }).click();
//         await page.getByText('2019', { exact: true }).click();
//         await page.getByText('January').click();
//         await page.getByText('1', { exact: true }).nth(1).click();

//         await policyListsPage.filters.toDateInput.click();
//         await page.getByText('24', { exact: true }).first().click(); // Picking a date

//         await policyListsPage.filters.apply();
//     });
// });
