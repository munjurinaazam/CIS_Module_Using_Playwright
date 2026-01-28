import { test, expect } from '@playwright/test';
import { FireDocumentPage } from '../../../pages/FireModule/FireDocumentPage';
import { CreateCustomerPage } from '../../../pages/FireModule/CreateCustomer/CreateCustomerPage_Personal';

test.describe('CIS Underwriting - Fire Module', () => {
    test.setTimeout(60000);
    test('Add Fire Customer Flow', async ({ page }) => {
        const fireDocumentPage = new FireDocumentPage(page);
        const createCustomerPage = new CreateCustomerPage(page);

        // Login
        await test.step('Login to the system', async () => {
            console.log('Navigating to login page...');
            await page.goto('https://cisqatest.green-delta.com/auth/login');
            await page.locator('input[name="username"]').fill('2145');
            await page.locator('input[name="password"]').fill('12345678');
            await page.getByRole('button', { name: 'Sign In' }).click();
            await page.screenshot({ path: 'images/photo/debug_1_login.png' });
        });

        // Select Branch
        await test.step('Select Branch', async () => {
            console.log('Selecting branch...');
            await page.getByRole('combobox').click();
            await page.getByRole('option', { name: 'AHO' }).click();
            await page.waitForTimeout(2000); // Wait for branch selection to propagate
            await page.screenshot({ path: 'images/photo/debug_2_branch.png' });
        });

        // Navigate to Underwriting -> Fire
        await test.step('Navigate to Fire Module', async () => {
            console.log('Navigating to Fire module...');
            const underwritingLink = page.locator('.menu-nav > .menu-item').filter({ hasText: 'Underwriting' }).locator('> a.menu-link');
            await underwritingLink.waitFor({ state: 'visible', timeout: 20000 });
            await underwritingLink.click();
            await page.screenshot({ path: 'images/photo/debug_3_underwriting_clicked.png' });

            const fireLink = page.locator('.menu-nav > .menu-item').filter({ hasText: 'Underwriting' }).locator('.menu-submenu .menu-item').filter({ hasText: 'Fire' }).locator('a.menu-link');
            await fireLink.waitFor({ state: 'visible', timeout: 20000 });
            await fireLink.click();
            await page.screenshot({ path: 'images/photo/debug_4_fire_clicked.png' });
        });

        // Click Add Fire Document
        await test.step('Click Add Fire Document', async () => {
            console.log('Clicking Add Fire Document...');
            await fireDocumentPage.clickAddFireDocument();
            await page.screenshot({ path: 'images/photo/debug_5_add_fire_doc.png' });
        });

        // Conditional Logic: Select or Create Customer
        await test.step('Check for Existing Customer or Create New', async () => {
            console.log('Checking for existing customers...');
            const hasExistingCustomer = await fireDocumentPage.hasCustomers();

            if (hasExistingCustomer) {
                console.log('Customer(s) found. Selecting the first customer...');
                await fireDocumentPage.selectCustomerAndContinue();
                await page.screenshot({ path: 'images/photo/debug_6_cust_selected.png' });
                console.log('Selected customer and continued.');
            } else {
                console.log('No customer found. Proceeding to Create New Customer...');
                // Click Create New Customer
                await fireDocumentPage.clickCreateNewCustomer();
                await page.screenshot({ path: 'images/photo/debug_6_create_cust_btn.png' });

                // Verify Create Customer Modal
                console.log('Verifying modal...');
                const title = await createCustomerPage.verifyModalVisible();
                expect(title).toContain('Create Customer');
                await page.screenshot({ path: 'images/photo/debug_7_modal_visible.png' });

                // Fill Customer Form (using robust locators from Page Object where possible)
                console.log('Filling form...');
                await page.locator('ng-select').filter({ hasText: '×PERSONAL×' }).getByRole('textbox').click();
                await page.getByTitle('PERSONAL').click();

                await createCustomerPage.firstNameInput.fill('Mr');
                await createCustomerPage.lastNameInput.fill('Martis');

                // Date of Birth
                await createCustomerPage.dobPicker.click();
                await page.getByRole('button', { name: '2026' }).click();
                await page.getByRole('button', { name: '‹' }).click();
                await page.getByRole('button', { name: '‹' }).click();
                await page.getByText('1996').click();
                await page.getByText('January').click();
                await page.getByText('18', { exact: true }).click();

                await createCustomerPage.mobileNoInput.fill('01777865671');

                await createCustomerPage.genderDropdown.click();
                await page.getByText('Female').click();

                await createCustomerPage.presentAddressInput.fill('Dhaka, Bangladesh');
                await createCustomerPage.permanentAddressInput.fill('Dhaka, Bangladesh');

                // NID - using a unique 10-digit numeric one to ensure Save succeeds
                const uniqueNid = '9' + Date.now().toString().slice(-9);
                await createCustomerPage.nidInput.fill(uniqueNid);

                // Fill other fields if necessary
                await createCustomerPage.fatherNameInput.fill('AZM AZAM');
                await createCustomerPage.motherNameInput.fill('Taslima');
                await createCustomerPage.emailInput.fill('munjurinaazam@gmail.com');
                await createCustomerPage.nationalityInput.fill('Bangladeshi');

                // Save and handle result
                console.log('Saving...');
                await createCustomerPage.saveButton.click({ force: true });
                await page.screenshot({ path: 'images/photo/debug_8_after_save.png' });

                const result = await createCustomerPage.handleSuccessModals();

                if (result.alreadyExists) {
                    console.log('Closing creation modal as customer already exists...');
                    await createCustomerPage.closeButton.click();
                    await createCustomerPage.modalTitle.waitFor({ state: 'hidden' });
                }

                await page.screenshot({ path: 'images/photo/debug_9_final_state.png' });

                // Select customer and continue
                console.log('Selecting customer from list...');
                await fireDocumentPage.selectCustomerAndContinue().catch(e => console.log('Could not select customer: ' + e.message));
            }
        });

        console.log('Flow finished.');

        // Capture final evidence
        await page.screenshot({ path: 'images/photo/AddFireCustomer_Final.png' });
    });
});
