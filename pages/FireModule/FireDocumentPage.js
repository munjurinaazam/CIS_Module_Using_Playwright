export class FireDocumentPage {
    constructor(page) {
        this.page = page;
        this.addFireDocumentButton = page.getByRole('button', { name: 'Add Fire Document' });
        this.createNewCustomerButton = page.getByRole('button', { name: 'Create New Customer' });
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.customerSelectionCheckbox = page.locator('.checkbox > span').first();
    }

    async clickAddFireDocument() {
        await this.addFireDocumentButton.waitFor({ state: 'visible', timeout: 15000 });
        await this.addFireDocumentButton.click();
    }

    async clickCreateNewCustomer() {
        await this.createNewCustomerButton.waitFor({ state: 'visible', timeout: 15000 });
        await this.createNewCustomerButton.click();
    }

    async hasCustomers() {
        try {
            await this.customerSelectionCheckbox.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch (e) {
            return false;
        }
    }

    async selectCustomerAndContinue() {
        await this.customerSelectionCheckbox.click();
        await this.continueButton.click();
    }
}
