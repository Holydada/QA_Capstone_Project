import LoginPage from '../pages/LoginPage';
import RecruitmentPage from '../pages/RecruitmentPage';
import VacancyPage from '../pages/VacancyPage';

describe('Recruitment Module - Vacancies Tests', () => {
  const loginPage = new LoginPage();
  const recruitmentPage = new RecruitmentPage();
  const vacancyPage = new VacancyPage();
  let loginData;
  let vacancyData;

  before(() => {
    cy.fixture('loginData').then((data) => {
      loginData = data;
    });
    cy.fixture('vacancyData').then((data) => {
      vacancyData = data;
    });
  });

  beforeEach(() => {
    loginPage.visit();
    loginPage.login(loginData.validLogin.username, loginData.validLogin.password);
    cy.wait(3000);
    recruitmentPage.navigateToRecruitment();
    recruitmentPage.navigateToVacancies();
  });

  afterEach(() => {
    cy.logout();
  });

  it('TC01 - Add New Vacancy: Should successfully add a vacancy with valid details', () => {
    recruitmentPage.clickAddButton();
    vacancyPage.fillVacancyForm(vacancyData.validVacancies[0]);
    vacancyPage.clickSave();
    vacancyPage.verifySuccessMessage();
  });

  it('TC02 - Mandatory Field Validation: Should show error for empty mandatory fields', () => {
    recruitmentPage.clickAddButton();
    vacancyPage.clickSave();
    cy.wait(1000);
    vacancyPage.verifyRequiredFields();
  });

  it('TC03 - Mandatory Field Validation: Should show error for missing vacancy name', () => {
    recruitmentPage.clickAddButton();
    const vacancy = { ...vacancyData.validVacancies[0], vacancyName: '' };
    vacancyPage.fillVacancyForm(vacancy);
    vacancyPage.clickSave();
    cy.wait(1000);
    vacancyPage.verifyRequiredFields();
  });

  it('TC04 - Search Vacancies: Should search vacancies by job title', () => {
    vacancyPage.searchVacancy('QA Engineer', null);
    vacancyPage.verifyVacancyInList();
  });

  it('TC05 - Search Vacancies: Should search vacancies by hiring manager', () => {
    vacancyPage.searchVacancy(null, 'Odis');
    vacancyPage.verifyVacancyInList();
  });

  // Data-Driven Testing with multiple vacancies
  vacancyData?.validVacancies?.forEach((vacancy, index) => {
    it(`TC0${6 + index} - DDT: Add vacancy - ${vacancy.vacancyName}`, () => {
      recruitmentPage.clickAddButton();
      vacancyPage.fillVacancyForm(vacancy);
      vacancyPage.clickSave();
      vacancyPage.verifySuccessMessage();
    });
  });
});
