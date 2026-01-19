# Test Cases for Recruitment Module - Vacancies Menu

## Test Case 1: Add New Vacancy with Valid Data
**Test Case ID:** TC_VAC_001  
**Module:** Recruitment - Vacancies  
**Priority:** High  
**Precondition:** User is logged in with valid credentials

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Click on "Add" button
3. Enter Vacancy Name: "Senior QA Engineer Position"
4. Select Job Title from dropdown: "QA Engineer"
5. Enter Hiring Manager: "Odis Adalwin"
6. Enter Number of Positions: "3"
7. Enter Description: "Looking for experienced QA professionals"
8. Click "Save" button

**Expected Result:** 
- Vacancy should be created successfully
- Success message should be displayed
- Vacancy should appear in the vacancies list

---

## Test Case 2: Add Vacancy - Mandatory Field Validation (Vacancy Name)
**Test Case ID:** TC_VAC_002  
**Module:** Recruitment - Vacancies  
**Priority:** High  
**Precondition:** User is logged in with valid credentials

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Click on "Add" button
3. Leave Vacancy Name field empty
4. Select Job Title from dropdown
5. Enter Hiring Manager
6. Click "Save" button

**Expected Result:** 
- Error message "Required" should be displayed for Vacancy Name field
- Vacancy should not be created

---

## Test Case 3: Add Vacancy - Mandatory Field Validation (Job Title)
**Test Case ID:** TC_VAC_003  
**Module:** Recruitment - Vacancies  
**Priority:** High  
**Precondition:** User is logged in with valid credentials

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Click on "Add" button
3. Enter Vacancy Name
4. Leave Job Title dropdown unselected
5. Enter Hiring Manager
6. Click "Save" button

**Expected Result:** 
- Error message "Required" should be displayed for Job Title field
- Vacancy should not be created

---

## Test Case 4: Add Vacancy - Mandatory Field Validation (Hiring Manager)
**Test Case ID:** TC_VAC_004  
**Module:** Recruitment - Vacancies  
**Priority:** High  
**Precondition:** User is logged in with valid credentials

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Click on "Add" button
3. Enter Vacancy Name
4. Select Job Title from dropdown
5. Leave Hiring Manager field empty
6. Click "Save" button

**Expected Result:** 
- Error message "Required" should be displayed for Hiring Manager field
- Vacancy should not be created

---

## Test Case 5: Add Vacancy - All Mandatory Fields Empty
**Test Case ID:** TC_VAC_005  
**Module:** Recruitment - Vacancies  
**Priority:** High  
**Precondition:** User is logged in with valid credentials

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Click on "Add" button
3. Leave all mandatory fields empty
4. Click "Save" button

**Expected Result:** 
- Error messages "Required" should be displayed for all mandatory fields
- Vacancy should not be created

---

## Test Case 6: Search Vacancy by Job Title
**Test Case ID:** TC_VAC_006  
**Module:** Recruitment - Vacancies  
**Priority:** Medium  
**Precondition:** User is logged in and vacancies exist in the system

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Select Job Title from dropdown: "QA Engineer"
3. Click "Search" button

**Expected Result:** 
- All vacancies with Job Title "QA Engineer" should be displayed
- Search results should be accurate

---

## Test Case 7: Search Vacancy by Hiring Manager
**Test Case ID:** TC_VAC_007  
**Module:** Recruitment - Vacancies  
**Priority:** Medium  
**Precondition:** User is logged in and vacancies exist in the system

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Enter Hiring Manager name in the search field
3. Select hiring manager from autocomplete dropdown
4. Click "Search" button

**Expected Result:** 
- All vacancies associated with the selected Hiring Manager should be displayed
- Search results should be accurate

---

## Test Case 8: Search Vacancy by Vacancy Name
**Test Case ID:** TC_VAC_008  
**Module:** Recruitment - Vacancies  
**Priority:** Medium  
**Precondition:** User is logged in and vacancies exist in the system

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Select Vacancy from dropdown
3. Click "Search" button

**Expected Result:** 
- The selected vacancy should be displayed in search results
- Search results should be accurate

---

## Test Case 9: Search Vacancy with Multiple Filters
**Test Case ID:** TC_VAC_009  
**Module:** Recruitment - Vacancies  
**Priority:** Medium  
**Precondition:** User is logged in and vacancies exist in the system

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Select Job Title from dropdown
3. Enter Hiring Manager
4. Select Status
5. Click "Search" button

**Expected Result:** 
- Vacancies matching all selected criteria should be displayed
- Search results should be accurate

---

## Test Case 10: Reset Search Filters
**Test Case ID:** TC_VAC_010  
**Module:** Recruitment - Vacancies  
**Priority:** Low  
**Precondition:** User is logged in and has applied search filters

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Apply any search filters
3. Click "Reset" button

**Expected Result:** 
- All search filters should be cleared
- All vacancies should be displayed

---

## Test Case 11: Add Vacancy with Maximum Character Limit
**Test Case ID:** TC_VAC_011  
**Module:** Recruitment - Vacancies  
**Priority:** Low  
**Precondition:** User is logged in with valid credentials

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Click on "Add" button
3. Enter Vacancy Name with maximum allowed characters
4. Fill other mandatory fields
5. Click "Save" button

**Expected Result:** 
- Vacancy should be created successfully if within character limit
- Appropriate validation message if exceeds limit

---

## Test Case 12: Add Vacancy with Special Characters in Name
**Test Case ID:** TC_VAC_012  
**Module:** Recruitment - Vacancies  
**Priority:** Low  
**Precondition:** User is logged in with valid credentials

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Click on "Add" button
3. Enter Vacancy Name with special characters: "QA Engineer @#$%"
4. Fill other mandatory fields
5. Click "Save" button

**Expected Result:** 
- System should handle special characters appropriately
- Either accept or show validation message based on business rules

---

## Test Case 13: Edit Existing Vacancy
**Test Case ID:** TC_VAC_013  
**Module:** Recruitment - Vacancies  
**Priority:** High  
**Precondition:** User is logged in and vacancy exists

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Click on edit icon for an existing vacancy
3. Modify Vacancy Name
4. Click "Save" button

**Expected Result:** 
- Vacancy should be updated successfully
- Success message should be displayed
- Updated information should be reflected in the list

---

## Test Case 14: Delete Vacancy
**Test Case ID:** TC_VAC_014  
**Module:** Recruitment - Vacancies  
**Priority:** High  
**Precondition:** User is logged in and vacancy exists

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Select a vacancy from the list
3. Click on delete icon
4. Confirm deletion

**Expected Result:** 
- Vacancy should be deleted successfully
- Success message should be displayed
- Vacancy should be removed from the list

---

## Test Case 15: Cancel Adding New Vacancy
**Test Case ID:** TC_VAC_015  
**Module:** Recruitment - Vacancies  
**Priority:** Low  
**Precondition:** User is logged in with valid credentials

**Test Steps:**
1. Navigate to Recruitment > Vacancies
2. Click on "Add" button
3. Fill in some fields
4. Click "Cancel" button

**Expected Result:** 
- User should be redirected to vacancies list page
- No vacancy should be created
- Entered data should be discarded
