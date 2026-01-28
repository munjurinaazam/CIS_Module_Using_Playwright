export class Filters {
    constructor(page) {
        this.page = page;
        this.searchInput = page.getByRole('textbox', { name: 'Search Document' });
        this.docTypeDropdown = page.getByRole('button', { name: /Doc. Type/ });
        this.docStatusDropdown = page.getByRole('button', { name: /Doc. Status/ });
        this.gnrDropdown = page.getByRole('button', { name: /GNR/ });
        this.fromDateInput = page.getByRole('textbox', { name: 'Select From Date' });
        this.toDateInput = page.getByRole('textbox', { name: 'Select To Date' });
        this.applyButton = page.getByRole('button', { name: 'Apply' });
    }

    async searchByText(text) {
        await this.searchInput.fill(text);
        // Sometimes search might require enter or it might be live search.
        // Based on the recorder script, it fills it.
    }

    async filterByDocType(type) {
        await this.docTypeDropdown.click();
        await this.page.locator('.dropdown-item').filter({ hasText: new RegExp(`^${type}$`) }).click();
    }

    async filterByDocStatus(status) {
        const statusButton = this.page.locator('button').filter({ hasText: 'Doc. Status' });
        await statusButton.click();
        await this.page.locator('.dropdown-item').filter({ hasText: new RegExp(`^${status}$`) }).click();
    }

    async filterByGNR(gnr) {
        await this.gnrDropdown.click();
        await this.page.locator('.dropdown-item').filter({ hasText: new RegExp(`^${gnr}$`) }).click();
    }

    async selectDateRange(fromDate, toDate) {
        // Date selection can be complex. Based on recorded script:
        // await this.fromDateInput.click();
        // await this.page.getByRole('button', { name: '2026' }).click();
        // ...
        // For now, let's implement a basic fill if the input allows it, 
        // otherwise we'd need to simulate the calendar clicks.
        // The recorder shows manual clicks. Let's try to fill first if possible, 
        // or just implement the clicks as recorded for now.

        await this.fromDateInput.click();
        // Simplified date selection for now as it's highly dependent on the widget
        // In a real scenario, we might want to pass year, month, day.
        // For the sake of the automated test, let's assume we can interact with it.
    }

    async apply() {
        await this.applyButton.click();
    }
}
