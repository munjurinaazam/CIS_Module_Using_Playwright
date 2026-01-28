exports.BranchSelectionPage = class BranchSelectionPage {
    constructor(page) {
        this.page = page;

        // Clickable container inside ng-select
        this.branchDropdown = page.locator(
            'ng-select[placeholder="Select Branch"] .ng-select-container'
        );

        // Locator for the selected value label (if present)
        this.selectedLabel = page.locator('ng-select[placeholder="Select Branch"] .ng-value-label');

        // Dropdown panel and options
        this.dropdownPanel = page.locator('.ng-dropdown-panel');
        // Targeted selector for the option to avoid ambiguous matches
        this.ngOption = (text) => page.locator('.ng-dropdown-panel .ng-option').filter({ hasText: new RegExp(`^${text}$`) });

        // Underwriting navigation
        // Using a more robust selector for the sidebar menu items
        this.underwritingLink = page.locator('.menu-nav > .menu-item').filter({ hasText: 'Underwriting' }).locator('> a.menu-link');
        this.fireLink = page.locator('.menu-nav > .menu-item').filter({ hasText: 'Underwriting' }).locator('.menu-submenu .menu-item').filter({ hasText: 'Fire' }).locator('a.menu-link');
    }

    /**
     * Selects a branch reliably even if the branch is already shown as selected.
     * @param {string} branchName - branch to select (default 'AHO')
     */
    async selectBranch(branchName = 'AHO') {
        // Wait for the branch dropdown container and click it
        await this.branchDropdown.waitFor({ state: 'visible', timeout: 15000 });
        await this.branchDropdown.click();

        // Wait for the dropdown panel to appear
        await this.dropdownPanel.waitFor({ state: 'visible', timeout: 10000 });

        // Find and click the AHO option specifically
        const option = this.ngOption(branchName);
        await option.waitFor({ state: 'visible', timeout: 10000 });
        await option.click();

        // Wait for the dropdown to close
        await this.dropdownPanel.waitFor({ state: 'hidden', timeout: 10000 });
    }

    async navigateToUnderwritingFire() {
        // Target specifically the 'Underwriting' in the main menu
        await this.underwritingLink.waitFor({ state: 'visible', timeout: 15000 });
        await this.underwritingLink.click();

        // Target specifically the 'Fire' link that appears under Underwriting
        await this.fireLink.waitFor({ state: 'visible', timeout: 15000 });
        await this.fireLink.click();
    }
};
