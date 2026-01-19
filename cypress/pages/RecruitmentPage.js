class RecruitmentPage {
  // Locators
  elements = {
    recruitmentMenu: () => cy.contains('span', 'Recruitment'),
    candidatesTab: () => cy.contains('a', 'Candidates'),
    vacanciesTab: () => cy.contains('a', 'Vacancies'),
    addButton: () => cy.get('button').contains('Add'),
    saveButton: () => cy.get('button[type="submit"]').contains('Save'),
    successMessage: () => cy.get('.oxd-toast-content-text'),
    requiredMessage: () => cy.get('.oxd-input-field-error-message')
  };

  // Actions
  navigateToRecruitment() {
    this.elements.recruitmentMenu().click();
    cy.wait(2000);
  }

  navigateToCandidates() {
    this.elements.candidatesTab().click();
    cy.wait(2000);
  }

  navigateToVacancies() {
    this.elements.vacanciesTab().click();
    cy.wait(2000);
  }

  clickAddButton() {
    this.elements.addButton().click();
    cy.wait(2000);
  }

  clickSaveButton() {
    this.elements.saveButton().click();
    cy.wait(2000);
  }

  verifySuccessMessage() {
    this.elements.successMessage().should('be.visible');
  }

  verifyRequiredMessage() {
    this.elements.requiredMessage().should('be.visible').and('contain', 'Required');
  }
}

export default RecruitmentPage;
