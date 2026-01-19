# 🚀 TestLink Quick Reference Card

## 📁 File to Import
**testlink-test-cases.xml** - Contains all 27 test cases ready to import!

---

## ⚡ 5-Minute Setup

### 1. Create Project
- Test Project Management → Create
- Name: `QA Capstone Project`
- Prefix: `QAC`

### 2. Create Test Plan
- Test Plan Management → Create
- Name: `QA Capstone Test Plan - Phase 1`

### 3. Create Build
- Test Plan Management → Builds/Releases → Create
- Name: `Build 1.0`

### 4. Import XML
- Test Specification → Right-click project → Import Test Cases
- Select: TestLink XML
- Upload: `testlink-test-cases.xml`
- ✅ 27 test cases imported!

### 5. Add to Test Plan
- Test Specification → Select each suite
- Check all test cases → Add to Test Plan

### 6. Execute
- Test Execution → Select test plan & build
- Execute each test case
- Mark: Pass/Fail/Blocked

### 7. Generate Report
- Test Reports and Metrics → Test Report
- Select: PDF format
- Download report

---

## 🎯 Test Case Count

| Module | Count |
|--------|-------|
| Login | 6 |
| Candidates | 6 |
| Vacancies | 15 |
| **TOTAL** | **27** |

---

## 🌐 OrangeHRM Credentials

**URL**: https://opensource-demo.orangehrmlive.com/
**Username**: Admin
**Password**: admin123

---

## 📋 Quick Navigation

### Login Tests
- Valid/Invalid credentials
- Empty field validations

### Candidates Tests
- Add candidate
- Mandatory validations
- Search functionality

### Vacancies Tests
- Add vacancy
- Field validations (name, job title, positions)
- Number validations (negative, zero, decimal)
- Search & edit functionality

---

## ✅ Completion Checklist

- [ ] Import XML (2 min)
- [ ] Add to test plan (2 min)
- [ ] Execute all 27 tests (60-90 min)
- [ ] Generate report (2 min)
- [ ] Take screenshots (5 min)

**Total Time**: ~2 hours

---

## 🎉 Done!

Once complete, you'll have:
- ✅ Professional test repository
- ✅ Executed test cases
- ✅ PDF report for submission
- ✅ Phase 1 complete!

**Next**: Phase 2 - Cypress Automation 🚀
