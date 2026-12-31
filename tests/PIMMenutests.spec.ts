
import { test, expect } from '../fixtures/fixture'
import { LoginModule } from '../modules/loginmodule';
import { PIMMenuPage } from '../pages/PIMMenupage';

test('Verify employee record once it is created', async ({ page, testFixture }) => {
    let loginModule = new LoginModule(page)
    await loginModule.loginUsingValidCredentials()
    let pimMenuPage = new PIMMenuPage(page);
    await pimMenuPage.clickPIMMenu()
    await pimMenuPage.clickAddBtn()
    await pimMenuPage.enterFirstName("Avinash")
    await pimMenuPage.enterLastName("Pingale")
    await pimMenuPage.clickOnSaveBtn()
});

test('Verify PIM menu navigation and top tabs are visible', async ({ page, testFixture }) => {
    const loginModule = new LoginModule(page);
    await loginModule.loginUsingValidCredentials();
    const pimMenuPage = new PIMMenuPage(page);
    await pimMenuPage.clickPIMMenu();

    await expect(page).toHaveURL(/pim\/viewEmployeeList/);
    await expect(pimMenuPage.configurationTab).toBeVisible();
    await expect(pimMenuPage.employeeListTab).toBeVisible();
    await expect(pimMenuPage.addEmployeeTab).toBeVisible();
    await expect(pimMenuPage.reportsTab).toBeVisible();
});

test('Verify navigating to Add Employee and Reports tabs inside PIM menu', async ({ page, testFixture }) => {
    const loginModule = new LoginModule(page);
    await loginModule.loginUsingValidCredentials();
    const pimMenuPage = new PIMMenuPage(page);
    await pimMenuPage.clickPIMMenu();

    await pimMenuPage.clickAddEmployeeTab();
    await expect(page).toHaveURL(/pim\/addEmployee/);

    await pimMenuPage.clickReportsTab();
    await expect(page).toHaveURL(/pim\/viewDefinedPredefinedReports/);
});

test('Verify Reset button clears Employee Id search field', async ({ page, testFixture }) => {
    const loginModule = new LoginModule(page);
    await loginModule.loginUsingValidCredentials();
    const pimMenuPage = new PIMMenuPage(page);
    await pimMenuPage.clickPIMMenu();

    await pimMenuPage.enterEmployeeId('1234');
    await expect(pimMenuPage.employeeIdInput).toHaveValue('1234');

    await pimMenuPage.clickResetBtn();
    await expect(pimMenuPage.employeeIdInput).toHaveValue('');
});

