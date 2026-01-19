# 📋 TestLink Complete Guide - QA Capstone Project

## 🎯 Quick Start
You have a ready-to-import XML file: **testlink-test-cases.xml**
- Contains 27 professionally written test cases
- Organized in 3 test suites
- Ready for direct import into TestLink

---

## 📦 What's Included

### Test Cases Breakdown:
1. **Login Module** - 6 test cases
   - Valid/Invalid login scenarios
   - Field validation tests
   
2. **Recruitment - Candidates** - 6 test cases
   - Add candidate functionality
   - Mandatory field validations
   - Search functionality

3. **Recruitment - Vacancies** - 15 test cases
   - Add vacancy with validations
   - Number of positions validation (negative, zero, decimal)
   - Search with multiple filters
   - Edit vacancy functionality

**Total: 27 Test Cases** ✅

---

## 🚀 Step-by-Step Import Process

### Step 1: Access TestLink
```
URL: http://localhost/testlink (or your TestLink URL)
Login with your credentials
```

### Step 2: Create Test Project
1. Click **"Test Project Management"** (top menu)
2. Click **"Create"** button
3. Fill in:
   - **Name**: `QA Capstone Project`
   - **Prefix**: `QAC`
   - **Description**: `QA Capstone Project - OrangeHRM Testing`
4. Enable: Requirements, Test Priority, Test Automation
5. Click **"Create"**

### Step 3: Create Test Plan
1. Click **"Test Plan Management"**
2. Select project: "QA Capstone Project"
3. Click **"Create"**
4. Fill in:
   - **Name**: `QA Capstone Test Plan - Phase 1`
   - **Description**: `Manual testing for Login and Recruitment modules`
   - Check: Active, Public
5. Click **"Create"**

### Step 4: Create Build
1. Stay in Test Plan Management
2. Select your test plan
3. Click **"Builds/Releases"** tab
4. Click **"Create"**
5. Fill in:
   - **Name**: `Build 1.0`
   - **Notes**: `Initial build for manual testing`
   - Check: Active, Open
6. Click **"Create"**

### Step 5: Import Test Cases (THE EASY WAY! 🎉)
1. Click **"Test Specification"** (top menu)
2. Make sure "QA Capstone Project" is selected
3. **Right-click** on project root node
4. Select **"Import Test Cases"**
5. Configure import:
   - **File Type**: `TestLink XML`
   - **File**: Browse and select `testlink-test-cases.xml`
   - **Duplicate handling**: `Generate new version`
6. Click **"Upload file"**
7. Review import summary
8. Click **"Import"** to confirm
9. ✅ **SUCCESS!** All 27 test cases imported!

### Step 6: Verify Import
Check the tree structure - you should see:
```
QA Capstone Project
├── Login Module (6 test cases)
├── Recruitment Module - Candidates (6 test cases)
└── Recruitment Module - Vacancies (15 test cases)
```

### Step 7: Add Test Cases to Test Plan
1. Stay in **"Test Specification"**
2. Click on "Login Module" suite
3. Select all test cases (checkbox at top)
4. Click **"Add to Test Plan"**
5. Select: "QA Capstone Test Plan - Phase 1"
6. Click **"Add"**
7. Repeat for Candidates and Vacancies suites
8. ✅ All test cases added to test plan!

### Step 8: Execute Test Cases
1. Click **"Test Execution"** (top menu)
2. Select test plan: "QA Capstone Test Plan - Phase 1"
3. Select build: "Build 1.0"
4. For each test case:
   - Click test case name
   - Review steps and expected results
   - Execute on OrangeHRM website
   - Mark result: ✅ Pass / ❌ Fail / ⚠️ Blocked
   - Add notes (optional)
   - Attach screenshots (for failures)
   - Click **"Save"**

### Step 9: Generate Report
1. Click **"Test Reports and Metrics"**
2. Select **"Test Report"**
3. Configure:
   - Test Plan: "QA Capstone Test Plan - Phase 1"
   - Build: "Build 1.0"
   - Include: Test case details, execution notes
4. Select format: **PDF** (for submission)
5. Click **"Generate Report"**
6. Download and save
7. ✅ Report ready for submission!

---

## 🎯 Test Execution Guide

### OrangeHRM Access
- **URL**: https://opensource-demo.orangehrmlive.com/
- **Username**: Admin
- **Password**: admin123

### Execution Tips

#### Login Module Tests:
- Test with valid credentials first
- Then test invalid scenarios
- Verify error messages appear correctly
- Check field validation (empty fields)

#### Candidates Module Tests:
- Navigate: **Recruitment > Candidates**
- Click **"Add"** to add new candidate
- Test mandatory fields by leaving them empty
- Use realistic test data
- Test search with different filters

#### Vacancies Module Tests:
- Navigate: **Recruitment > Vacancies**
- Click **"Add"** to add new vacancy
- Test all validation scenarios:
  - Empty mandatory fields
  - Negative numbers
  - Zero value
  - Decimal values
- Test search functionality
- Test edit functionality

---

## 📊 Expected Results Summary

| Module | Total Tests | Expected Pass | Expected Fail |
|--------|------------|---------------|---------------|
| Login | 6 | 6 | 0 |
| Candidates | 6 | 6 | 0 |
| Vacancies | 15 | 15 | 0 |
| **TOTAL** | **27** | **27** | **0** |

*Note: All tests should pass if OrangeHRM is working correctly*

---

## 📸 Screenshots to Capture

1. **TestLink Project Structure** - Tree view with all suites
2. **Test Case Details** - Sample test case with steps
3. **Test Execution Screen** - During execution
4. **Test Results Summary** - After execution
5. **Test Execution Report** - Generated PDF
6. **Metrics Dashboard** - Pass/Fail statistics

---

## ⚠️ Troubleshooting

### Problem: XML import fails
**Solution**: 
- Verify file is `testlink-test-cases.xml`
- Select "TestLink XML" as file type
- Check file is not corrupted

### Problem: Test cases not visible after import
**Solution**:
- Refresh the page (F5)
- Check correct project is selected
- Expand tree nodes

### Problem: Cannot add test cases to test plan
**Solution**:
- Verify test plan is created and active
- Make sure you're in correct project
- Try refreshing the page

### Problem: Cannot execute tests
**Solution**:
- Verify test cases are added to test plan
- Check build is created and active
- Select correct test plan and build

---

## ✅ Submission Checklist

- [ ] TestLink project created
- [ ] Test plan created
- [ ] Build created
- [ ] XML file imported successfully
- [ ] All 27 test cases visible in tree
- [ ] All test cases added to test plan
- [ ] All 27 test cases executed
- [ ] Results marked (Pass/Fail/Blocked)
- [ ] Screenshots attached for failures
- [ ] Test execution report generated (PDF)
- [ ] Screenshots of TestLink captured
- [ ] Report saved for submission

---

## 📧 Deliverables for Phase 1

Submit these items:
1. **Test Execution Report** (PDF from TestLink)
2. **Screenshots folder** containing:
   - TestLink project structure
   - Test execution summary
   - Sample test case
   - Metrics/dashboard
3. **Summary document** with:
   - Total test cases: 27
   - Passed: X
   - Failed: Y
   - Pass rate: X%

---

## 🎉 Success Criteria

You've completed Phase 1 when:
- ✅ All 27 test cases imported
- ✅ All test cases executed
- ✅ Professional report generated
- ✅ Screenshots captured
- ✅ Ready for instructor review

**Time Estimate**: 2-3 hours for complete execution

---

## 💡 Pro Tips

1. **Execute systematically**: Complete one module at a time
2. **Take notes**: Document any issues or observations
3. **Screenshot everything**: Especially failures and validations
4. **Be thorough**: Follow each step exactly as written
5. **Double-check**: Review results before generating final report

---

## 🚀 Next Steps

After completing Phase 1:
1. ✅ Phase 1 complete - TestLink done!
2. ➡️ Move to Phase 2 - Cypress Automation
3. ➡️ Then Phase 3 - K6 Performance Testing

**You're doing great! Keep going!** 💪
