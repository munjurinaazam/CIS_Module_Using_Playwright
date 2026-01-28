export class CreateCustomerPage {
    constructor(page) {
        this.page = page;
        this.modalTitle = page.locator('div.modal-header.w-100');

        // Form Fields
        this.customerTypeDropdown = page.locator('ng-select[formcontrolname="customerType"]');
        this.firstNameInput = page.locator('input[formcontrolname="firstName"]');
        this.lastNameInput = page.locator('input[formcontrolname="lastName"]');
        this.mobileNoInput = page.locator('input[formcontrolname="mobileNo"]');
        this.genderDropdown = page.locator('ng-select[formcontrolname="gender"]');
        this.presentAddressInput = page.locator('input[formcontrolname="presentAddress"]');
        this.permanentAddressInput = page.locator('input[formcontrolname="permanentAddress"]');
        this.nidInput = page.locator('input[formcontrolname="nid"]');
        this.birthRegNoInput = page.locator('input[formcontrolname="birthRegNo"]');
        this.passportNoInput = page.locator('input[formcontrolname="passportNo"]');
        this.fatherNameInput = page.locator('input[formcontrolname="fatherName"]');
        this.motherNameInput = page.locator('input[formcontrolname="motherName"]');
        this.spouseNameInput = page.locator('input[formcontrolname="spouseName"]');
        this.emailInput = page.locator('input[formcontrolname="email"]');
        this.incomeSourceInput = page.locator('input[formcontrolname="incomeSource"]');
        this.tinInput = page.locator('input[formcontrolname="tin"]');
        this.nationalityInput = page.locator('input[formcontrolname="nationality"]');
        this.tradeLicenseNoInput = page.locator('input[formcontrolname="tradeLicenseNo"]');
        this.companyRegAuthorityInput = page.locator('input[formcontrolname="companyRegAuthority"]');
        this.contactPersonInput = page.locator('input[formcontrolname="contactPerson"]');
        this.officeContactNoInput = page.locator('input[formcontrolname="officeContactNo"]');

        // Date Pickers
        this.dobPicker = page.locator('input[formcontrolname="dateOfBirth"]');
        this.passportExpireDatePicker = page.locator('input[formcontrolname="passportExpireDate"]');
        this.registrationIssueDatePicker = page.locator('input[formcontrolname="registrationIssueDate"]');

        // Buttons
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.acceptButton = page.getByRole('button', { name: 'Accept' });
        this.okButton = page.getByRole('button', { name: 'OK' });
        this.closeButton = page.locator('.modal-header .close');
        this.popupMessage = page.locator('.swal2-html-container, .swal2-title, .modal-body'); // Generic locators for popup message
    }

    async verifyModalVisible() {
        await this.modalTitle.waitFor({ state: 'visible', timeout: 10000 });
        return await this.modalTitle.textContent();
    }

    async fillCustomerForm(data) {
        if (data.firstName) await this.firstNameInput.fill(data.firstName);
        if (data.lastName) await this.lastNameInput.fill(data.lastName);
        if (data.mobileNo) await this.mobileNoInput.fill(data.mobileNo);
        if (data.presentAddress) await this.presentAddressInput.fill(data.presentAddress);
        if (data.permanentAddress) await this.permanentAddressInput.fill(data.permanentAddress);
        if (data.nid) await this.nidInput.fill(data.nid);
        if (data.email) await this.emailInput.fill(data.email);
        // Add more fields as needed based on common usage
    }

    async selectDate(selector, year, month, day) {
        await selector.click();
        // This is a simplified version; real implementation might need to navigate the calendar
        // Given the user's script, it clicks specifically:
        // await this.page.getByRole('button', { name: '2026' }).click();
        // await this.page.getByText('1996').click();
        // etc.
        // For now, I'll follow the user's specific clicks in the test case.
    }

    async clickSave() {
        await this.saveButton.click();
    }

    async handleSuccessModals() {
        console.log('Waiting for "Are you sure?" popup...');
        try {
            await this.acceptButton.waitFor({ state: 'visible', timeout: 10000 });
            await this.acceptButton.click();
            console.log('Clicked Accept.');
        } catch (e) {
            console.log('Accept button not found, moving to result check.');
        }

        console.log('Waiting for success/error popup...');
        await this.okButton.waitFor({ state: 'visible', timeout: 30000 });
        const messageText = await this.popupMessage.first().innerText().catch(() => '');
        const alreadyExists = messageText.toLowerCase().includes('already exists');

        if (alreadyExists) {
            console.log('Detected: this customer already exists');
        }

        await this.okButton.click();
        console.log('Clicked OK.');

        return { alreadyExists, message: messageText };
    }
}
