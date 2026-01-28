// import { Filters } from '../CommonComponents/Filters';

// export class PolicyListsPage {
//     constructor(page) {
//         this.page = page;
//         this.filters = new Filters(page);

//         // Use more robust selectors for branch and sidebar
//         this.branchDropdown = page.locator('ng-select[placeholder="Select Branch"] .ng-select-container');
//         this.dropdownPanel = page.locator('.ng-dropdown-panel');
//         this.underwritingLink = page.locator('.menu-nav > .menu-item').filter({ hasText: 'Underwriting' }).locator('> a.menu-link');
//         this.fireLink = page.locator('.menu-nav > .menu-item').filter({ hasText: 'Underwriting' }).locator('.menu-submenu .menu-item').filter({ hasText: 'Fire' }).locator('a.menu-link');

//         this.addFireDocumentButton = page.getByRole('button', { name: 'Add Fire document' });
//         this.documentListRow = page.getByRole('gridcell'); // Generic locator for document rows
//     }

//     async navigateToFireModule() {
//         // Select branch if not already selected
//         await this.branchDropdown.waitFor({ state: 'visible', timeout: 15000 });
//         await this.branchDropdown.click();
//         await this.dropdownPanel.waitFor({ state: 'visible', timeout: 10000 });
//         await this.page.locator('.ng-dropdown-panel .ng-option').filter({ hasText: /^AHO$/ }).click();

//         // Navigate to Fire
//         await this.underwritingLink.waitFor({ state: 'visible', timeout: 15000 });
//         await this.underwritingLink.click();
//         await this.fireLink.waitFor({ state: 'visible', timeout: 15000 });
//         await this.fireLink.click();
//     }

//     async isDocumentListEmpty() {
//         // If there's no document, "Add Fire document" will be visible
//         // We can check if any document rows exist or if the button is visible
//         return await this.addFireDocumentButton.isVisible();
//     }

//     async getFirstDocumentID() {
//         // Based on recorded script: GDI/AHO/12/2024/FIR/P/
//         return await this.page.getByRole('gridcell').first().textContent();
//     }
// }