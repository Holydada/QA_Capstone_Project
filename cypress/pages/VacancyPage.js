class VacancyPage {
  // Locators
  elements = {
    vacancyNameInput: () => cy.get('.oxd-grid-item').eq(0).find('input').eq(1),
    jobTitleDropdown: () => cy.get('.oxd-select-text-input').eq(0),
    descriptionTextarea: () => cy.get('textarea'),
    hiringManagerInput: () => cy.get('input[placeholder="Type for hints..."]'),
    numberOfPositionsInput: () => cy.get('.oxd-grid-item').eq(2).find('input').eq(1),
    saveButton: () => cy.get('button[type="submit"]').contains('Save'),
    requiredMessage: () => cy.get('.oxd-input-field-error-message'),
    successMessage: () => cy.get('.oxd-toast-content-text'),
    
    // Search elements
    searchJobTitleDropdown: () => cy.get('.oxd-select-text-input').eq(0),
    searchVacancyDropdown: () => cy.get('.oxd-select-text-input').eq(1),
    searchHiringManagerInput: () => cy.get('input[placeholder="Type for hints..."]'),
    searchButton: () => cy.get('button[type="submit"]').contains('Search'),
    resetButton: () => cy.get('button[type="button"]').contains('Reset'),
    vacancyList: () => cy.get('.oxd-table-body')
  };

  // Actions
  fillVacancyForm(vacancyData) {
    this.elements.vacancyNameInput().clear().type(vacancyData.vacancyName);
    
    // Select Job Title
    this.elements.jobTitleDropdown().click();
    cy.wait(500);
    cy.contains(vacancyData.jobTitle).click();
    
    // Enter Hiring Manager
    this.elements.hiringManagerInput().type(vacancyData.hiringManager);
    cy.wait(1000);
    cy.get('.oxd-autocomplete-dropdown').first().click();
    
    // Number of positions
    if (vacancyData.numberOfPositions) {
      this.elements.numberOfPositionsInput().clear().type(vacancyData.numberOfPositions);
    }
    
    // Description
    if (vacancyData.description) {
      this.elements.descriptionTextarea().clear().type(vacancyData.description);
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

  searchVacancy(jobTitle, hiringManager) {
    if (jobTitle) {
      this.elements.searchJobTitleDropdown().click();
      cy.wait(500);
      cy.contains(jobTitle).click();
    }
    if (hiringManager) {
      this.elements.searchHiringManagerInput().type(hiringManager);
      cy.wait(1000);
      cy.get('.oxd-autocomplete-dropdown').first().click();
    }
    this.elements.searchButton().click();
    cy.wait(2000);
  }

  verifyVacancyInList() {
    this.elements.vacancyList().should('be.visible');
  }
}

export default VacancyPage;
