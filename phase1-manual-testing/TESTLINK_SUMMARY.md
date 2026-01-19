# 📊 TestLink Test Cases Summary

## Project Overview
**Project Name**: QA Capstone Project  
**Application Under Test**: OrangeHRM  
**Test Type**: Manual Functional Testing  
**Total Test Cases**: 27

---

## Test Suite Structure

### 1. Login Module (6 Test Cases)

| Test ID | Test Case Name | Priority | Type |
|---------|---------------|----------|------|
| TC_LOGIN_001 | Valid Login with Correct Credentials | High | Positive |
| TC_LOGIN_002 | Invalid Login with Wrong Password | High | Negative |
| TC_LOGIN_003 | Invalid Login with Wrong Username | High | Negative |
| TC_LOGIN_004 | Login with Empty Username | Medium | Validation |
| TC_LOGIN_005 | Login with Empty Password | Medium | Validation |
| TC_LOGIN_006 | Login with Both Fields Empty | Medium | Validation |

**Coverage**: Authentication, Field Validation, Error Handling

---

### 2. Recruitment Module - Candidates (6 Test Cases)

| Test ID | Test Case Name | Priority | Type |
|---------|---------------|----------|------|
| TC_CAND_001 | Add New Candidate Successfully | High | Positive |
| TC_CAND_002 | Validate Mandatory First Name Field | Medium | Validation |
| TC_CAND_003 | Validate Mandatory Last Name Field | Medium | Validation |
| TC_CAND_004 | Validate Email Format | Medium | Validation |
| TC_CAND_005 | Search Candidate by Job Title | Medium | Functional |
| TC_CAND_006 | Search Candidate by Hiring Manager | Medium | Functional |

**Coverage**: CRUD Operations, Field Validation, Search Functionality

---

### 3. Recruitment Module - Vacancies (15 Test Cases)

| Test ID | Test Case Name | Priority | Type |
|---------|---------------|----------|------|
| TC_VAC_001 | Add New Vacancy with All Mandatory Fields | High | Positive |
| TC_VAC_002 | Validate Mandatory Vacancy Name Field | High | Validation |
| TC_VAC_003 | Validate Mandatory Job Title Field | High | Validation |
| TC_VAC_004 | Validate Mandatory Number of Positions Field | High | Validation |
| TC_VAC_005 | Validate Negative Number of Positions | Medium | Validation |
| TC_VAC_006 | Validate Zero Number of Positions | Medium | Validation |
| TC_VAC_007 | Validate Decimal Number of Positions | Medium | Validation |
| TC_VAC_008 | Validate Vacancy Name Maximum Length | Medium | Validation |
| TC_VAC_009 | Add Vacancy with Description Field | Medium | Positive |
| TC_VAC_010 | Search Vacancy by Job Title | Medium | Functional |
| TC_VAC_011 | Search Vacancy by Hiring Manager | Medium | Functional |
| TC_VAC_012 | Search Vacancy by Vacancy Name | Medium | Functional |
| TC_VAC_013 | Search Vacancy with Multiple Filters | Medium | Functional |
| TC_VAC_014 | Reset Search Filters | Low | Functional |
| TC_VAC_015 | Edit Existing Vacancy | Medium | Functional |

**Coverage**: CRUD Operations, Field Validation, Boundary Testing, Search Functionality

---

## Test Coverage Analysis

### By Test Type
- **Positive Tests**: 3 (11%)
- **Negative Tests**: 2 (7%)
- **Validation Tests**: 14 (52%)
- **Functional Tests**: 8 (30%)

### By Priority
- **High Priority**: 10 (37%)
- **Medium Priority**: 16 (59%)
- **Low Priority**: 1 (4%)

### By Module
- **Login**: 6 tests (22%)
- **Candidates**: 6 tests (22%)
- **Vacancies**: 15 tests (56%)

---

## Test Scenarios Covered

### ✅ Login Module
- Valid authentication
- Invalid credentials handling
- Empty field validation
- Error message verification

### ✅ Candidates Module
- Add new candidate
- Mandatory field validation
- Email format validation
- Search by job title
- Search by hiring manager

### ✅ Vacancies Module
- Add new vacancy
- Mandatory field validation
- Number of positions validation:
  - Negative values
  - Zero value
  - Decimal values
- Vacancy name length validation
- Description field handling
- Search functionality:
  - By job title
  - By hiring manager
  - By vacancy name
  - Multiple filters
- Reset filters
- Edit existing vacancy

---

## Expected Test Results

### Assumptions
- OrangeHRM demo site is accessible
- All features are working as designed
- No known bugs in the system

### Expected Outcomes
- **Total Tests**: 27
- **Expected Pass**: 27 (100%)
- **Expected Fail**: 0 (0%)
- **Expected Blocked**: 0 (0%)

*Note: Actual results may vary based on application state*

---

## Test Data Requirements

### Login Credentials
- **Valid**: Admin / admin123
- **Invalid**: Various combinations for negative testing

### Candidate Data
- First Name, Last Name
- Valid email format
- Vacancy selection
- Optional fields

### Vacancy Data
- Vacancy Name (string, max length)
- Job Title (dropdown)
- Number of Positions (positive integer)
- Hiring Manager (optional)
- Description (optional)

---

## Test Environment

### Application
- **Name**: OrangeHRM
- **URL**: https://opensource-demo.orangehrmlive.com/
- **Version**: Demo/Latest
- **Type**: Web Application

### Browser Requirements
- Chrome (recommended)
- Firefox
- Edge
- Safari

### Test Management Tool
- **Tool**: TestLink
- **Version**: Latest
- **Installation**: Local

---

## Execution Guidelines

### Pre-requisites
1. TestLink installed and accessible
2. OrangeHRM demo site accessible
3. Valid login credentials available
4. Browser with internet connection

### Execution Steps
1. Import test cases from XML
2. Add test cases to test plan
3. Create build
4. Execute test cases sequentially
5. Mark results (Pass/Fail/Blocked)
6. Attach screenshots for failures
7. Add execution notes
8. Generate test report

### Post-execution
1. Review all test results
2. Verify all tests are marked
3. Generate comprehensive report
4. Export report as PDF
5. Capture screenshots
6. Prepare submission package

---

## Deliverables

### Required Artifacts
1. **Test Execution Report** (PDF)
   - Test case details
   - Execution results
   - Pass/Fail statistics
   - Execution notes

2. **Screenshots**
   - TestLink project structure
   - Test execution screen
   - Test results summary
   - Metrics dashboard

3. **Summary Document**
   - Total test cases: 27
   - Execution statistics
   - Pass rate percentage
   - Key findings

---

## Quality Metrics

### Coverage Metrics
- **Functional Coverage**: 100% of specified requirements
- **Module Coverage**: Login + Recruitment (Candidates & Vacancies)
- **Test Type Coverage**: Positive, Negative, Validation, Functional

### Execution Metrics
- **Total Test Cases**: 27
- **Estimated Execution Time**: 90-120 minutes
- **Average Time per Test**: 3-5 minutes

---

## Success Criteria

Phase 1 is considered successful when:
- ✅ All 27 test cases imported into TestLink
- ✅ All test cases executed
- ✅ Results documented (Pass/Fail/Blocked)
- ✅ Screenshots captured for evidence
- ✅ Test execution report generated
- ✅ Report exported and ready for submission

---

## Notes

### Important Points
- All test cases include detailed steps
- Expected results are clearly defined
- Preconditions are specified
- Execution time estimates provided
- Priority levels assigned

### Best Practices
- Execute tests in order (Login → Candidates → Vacancies)
- Take screenshots for all failures
- Add detailed notes for any issues
- Verify expected results carefully
- Document any deviations

---

## Contact Information

**Instructors**:
- erkuandlove@gmail.com
- mengaye.pro@gmail.com

**Project**: QA Capstone Project  
**Phase**: Phase 1 - Manual Testing  
**Status**: Ready for Execution

---

**Document Version**: 1.0  
**Last Updated**: January 2026  
**Prepared By**: QA Capstone Student
