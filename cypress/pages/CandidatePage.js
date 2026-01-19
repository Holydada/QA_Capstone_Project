class CandidatePage {
  // Locators
  elements = {
    firstNameInput: () => cy.get('input[name="firstName"]'),
    middleNameInput: () => cy.get('input[name="middleName"]'),
    lastNameInput: () => cy.get('input[name="lastName"]'),
    emailInput: () => cy.get('.oxd-grid-item').eq(0).find('input').eq(1),
    contactNumberInput: () => cy.get('.oxd-grid-item').eq(1).find('input').eq(1),
    keywordsInput: () => cy.get('input[placeholder="Enter comma seperated words..."]'),
    notesTextarea: () => cy.get('textarea'),
    saveButton: () => cy.get('button[type="submit"]').contains('Save'),
    requiredMessage: () => cy.get('.oxd-input-field-error-message'),
    successMessage: () => cy.get('.oxd-toast-content-text'),
    
    // Search elements
    jobTitleDropdown: () => cy.get('.oxd-select-text-input').eq(0),
    hiringManagerInput: () => cy.get('input[placeholder="Type for hints..."]').eq(0),
    searchButton: () => cy.get('button[type="submit"]').contains('Search'),
    resetButton: () => cy.get('button[type="button"]').contains('Reset'),
    candidateList: () => cy.get('.oxd-table-body')
  };

  // Actions
  fillCandidateForm(candidateData) {
    this.elements.firstNameInput().clear().type(candidateData.firstName);
    if (candidateData.middleName) {
      this.elements.middleNameInput().clear().type(candidateData.middleName);
    }
    this.elements.lastNameInput().clear().type(candidateData.lastName);
    this.elements.emailInput().clear().type(candidateData.email);
    if (candidateData.contactNumber) {
      this.elements.contactNumberInput().clear().type(candidateData.contactNumber);
    }
    if (candidateData.keywords) {
      this.elements.keywordsInput().clear().type(candidateData.keywords);
    }
    if (candidateData.notes) {
      this.elements.notesTextarea().clear().type(candidateData.notes);
    }
  }

  clickSave() {
    this.elements.saveButton().click();
    cy.wait(3000);
  }

  verifyRequiredFields() {
    this.elements.requiredMessage().should('be.visible');
  }

  verifySuccessMessage() {
    this.elements.successMessage().should('be.visible');
  }

  searchCandidate(jobTitle, hiringManager) {
    if (jobTitle) {
      this.elements.jobTitleDropdown().click();
      cy.contains(jobTitle).click();
    }
    if (hiringManager) {
      this.elements.hiringManagerInput().type(hiringManager);
      cy.wait(1000);
      cy.get('.oxd-autocomplete-dropdown').first().click();
    }
    this.elements.searchButton().click();
    cy.wait(2000);
  }

  verifyCandidateInList() {
    this.elements.candidateList().should('be.visible');
  }
}

export default CandidatePage;
