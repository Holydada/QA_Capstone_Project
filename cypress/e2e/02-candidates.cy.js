import LoginPage from '../pages/LoginPage';
import RecruitmentPage from '../pages/RecruitmentPage';
import CandidatePage from '../pages/CandidatePage';

describe('Recruitment Module - Candidates Tests', () => {
  const loginPage = new LoginPage();
  const recruitmentPage = new RecruitmentPage();
  const candidatePage = new CandidatePage();
  let loginData;
  let candidateData;

  before(() => {
    cy.fixture('loginData').then((data) => {
      loginData = data;
    });
    cy.fixture('candidateData').then((data) => {
      candidateData = data;
    });
  });

  beforeEach(() => {
    loginPage.visit();
    loginPage.login(loginData.validLogin.username, loginData.validLogin.password);
    cy.wait(3000);
    recruitmentPage.navigateToRecruitment();
    recruitmentPage.navigateToCandidates();
  });

  afterEach(() => {
    cy.logout();
  });

  it('TC01 - Add New Candidate: Should successfully add a candidate with valid details', () => {
    recruitmentPage.clickAddButton();
    candidatePage.fillCandidateForm(candidateData.validCandidates[0]);
    candidatePage.clickSave();
    candidatePage.verifySuccessMessage();
  });

  it('TC02 - Mandatory Field Validation: Should show error for empty mandatory fields', () => {
    recruitmentPage.clickAddButton();
    candidatePage.clickSave();
    cy.wait(1000);
    candidatePage.verifyRequiredFields();
  });

  it('TC03 - Mandatory Field Validation: Should show error for missing first name', () => {
    recruitmentPage.clickAddButton();
    const candidate = { ...candidateData.validCandidates[0], firstName: '' };
    candidatePage.fillCandidateForm(candidate);
    candidatePage.clickSave();
    cy.wait(1000);
    candidatePage.verifyRequiredFields();
  });

  it('TC04 - Mandatory Field Validation: Should show error for missing last name', () => {
    recruitmentPage.clickAddButton();
    const candidate = { ...candidateData.validCandidates[0], lastName: '' };
    candidatePage.fillCandidateForm(candidate);
    candidatePage.clickSave();
    cy.wait(1000);
    candidatePage.verifyRequiredFields();
  });

  it('TC05 - Search Candidates: Should search candidates by job title', () => {
    candidatePage.searchCandidate('QA Engineer', null);
    candidatePage.verifyCandidateInList();
  });

  // Data-Driven Testing with multiple candidates
  candidateData?.validCandidates?.forEach((candidate, index) => {
    it(`TC0${6 + index} - DDT: Add candidate - ${candidate.firstName} ${candidate.lastName}`, () => {
      recruitmentPage.clickAddButton();
      candidatePage.fillCandidateForm(candidate);
      candidatePage.clickSave();
      candidatePage.verifySuccessMessage();
    });
  });
});
