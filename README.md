# QA Capstone Project

Complete Quality Assurance project covering Manual Testing, Automation Testing with Cypress, and Performance Testing with K6.

## 🎯 Project Overview

**Application Under Test:** OrangeHRM  
**Website:** https://opensource-demo.orangehrmlive.com  
**Credentials:** Username: `Admin` | Password: `admin123`

**Target Modules:**
- Login Module
- Recruitment Module (Candidates Menu)
- Recruitment Module (Vacancies Menu)

## 📋 Project Structure

```
qa-capstone-project/
├── cypress/
│   ├── e2e/
│   │   ├── 01-login.cy.js
│   │   ├── 02-candidates.cy.js
│   │   └── 03-vacancies.cy.js
│   ├── fixtures/
│   │   ├── loginData.json
│   │   ├── candidateData.json
│   │   └── vacancyData.json
│   ├── pages/
│   │   ├── LoginPage.js
│   │   ├── RecruitmentPage.js
│   │   ├── CandidatePage.js
│   │   └── VacancyPage.js
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── k6-tests/
│   ├── login-performance-test.js
│   └── test-data.json
├── phase1-manual-testing/
│   ├── README.md
│   └── test-cases-vacancies.md
├── cypress.config.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- K6 (for performance testing)
- TestLink (for manual testing)
- Jira account

### Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Install K6**
- Windows: Download from https://k6.io/docs/getting-started/installation/
- Or use Chocolatey: `choco install k6`

## 📝 Phase 1: Manual Testing

### Jira Setup
1. Create Jira project: "QA Capstone Project"
2. Create tasks for all three phases
3. Invite instructors:
   - erkuandlove@gmail.com
   - mengaye.pro@gmail.com

### TestLink Setup
1. Open TestLink (http://localhost/testlink)
2. Create Test Project: "QA Capstone Project"
3. Create Test Suites:
   - Login Module
   - Recruitment - Candidates
   - Recruitment - Vacancies
4. Upload test cases from `phase1-manual-testing/test-cases-vacancies.md`
5. Execute test cases and mark Pass/Fail
6. Generate test execution report

**Deliverables:**
- ✅ Jira project with tasks
- ✅ Test cases in TestLink
- ✅ Test execution report

## 🤖 Phase 2: Automation Testing with Cypress

### Features Implemented
- ✅ Page Object Model (POM)
- ✅ Data-Driven Testing (DDT)
- ✅ Cypress Hooks (before, beforeEach, after, afterEach)
- ✅ Parameterization
- ✅ Test Retries (configured for 2 retries)
- ✅ Mochawesome Reporting
- ✅ Custom Commands

### Running Tests

**Open Cypress Test Runner**
```bash
npm run cypress:open
```

**Run All Tests (Headless)**
```bash
npm run cypress:run
```

**Run Tests in Chrome**
```bash
npm run cypress:run:chrome
```

**Run Specific Test File**
```bash
npx cypress run --spec "cypress/e2e/01-login.cy.js"
```

### Test Coverage

**Login Module (01-login.cy.js)**
- Valid login with correct credentials
- Invalid login scenarios (wrong username/password)
- Field validation (empty fields)
- Data-driven testing with multiple invalid credentials

**Candidates Module (02-candidates.cy.js)**
- Add new candidate with valid details
- Mandatory field validation
- Search candidates by job title and hiring manager
- Data-driven testing with multiple candidates

**Vacancies Module (03-vacancies.cy.js)**
- Add new vacancy with valid details
- Mandatory field validation
- Search vacancies by job title and hiring manager
- Data-driven testing with multiple vacancies

### Cypress Cloud Setup

1. **Create Cypress Cloud Account**
   - Go to https://cloud.cypress.io
   - Sign up or log in

2. **Create Project**
   - Create new project: "QA Capstone Project"
   - Copy the Project ID

3. **Configure Project**
   - Add Project ID to `cypress.config.js`:
   ```javascript
   projectId: 'your-project-id'
   ```

4. **Run Tests on Cypress Cloud**
   ```bash
   npx cypress run --record --key <your-record-key>
   ```

5. **Invite Instructors**
   - Go to Project Settings > Team
   - Invite: erkuandlove@gmail.com, mengaye.pro@gmail.com

### Reports
- Mochawesome reports are generated in `cypress/reports/`
- Open `cypress/reports/index.html` in browser to view

**Deliverables:**
- ✅ Cypress test scripts with POM and DDT
- ✅ Mochawesome reports
- ✅ Cypress Cloud integration

## ⚡ Phase 3: Performance Testing with K6

### Features Implemented
- ✅ Parameterization with external JSON data
- ✅ Assertions for performance metrics
- ✅ Ramping scenarios (ramp-up, steady, ramp-down)
- ✅ Custom metrics tracking
- ✅ HTML and JSON reports

### Running Performance Tests

**Basic Run**
```bash
npm run k6:run
```

**Or directly with K6**
```bash
k6 run k6-tests/login-performance-test.js
```

### Test Scenarios
- Ramp-up: 0 → 10 users (30s)
- Steady: 10 users (1 min)
- Ramp-up: 10 → 20 users (30s)
- Steady: 20 users (1 min)
- Ramp-down: 20 → 0 users (30s)

### Performance Thresholds
- 95% of requests < 2000ms
- Error rate < 10%
- Response time < 1000ms (target)

### Grafana Visualization

1. **Install InfluxDB**
   ```bash
   # Windows: Download from https://portal.influxdata.com/downloads/
   ```

2. **Install Grafana**
   ```bash
   # Windows: Download from https://grafana.com/grafana/download
   ```

3. **Configure InfluxDB**
   - Create database: `k6`
   - Configure data source in Grafana

4. **Run K6 with InfluxDB Output**
   ```bash
   k6 run --out influxdb=http://localhost:8086/k6 k6-tests/login-performance-test.js
   ```

5. **Import K6 Dashboard in Grafana**
   - Dashboard ID: 2587
   - View metrics: response time, error rate, throughput

6. **Invite Instructors to Grafana**
   - Add users: erkuandlove@gmail.com, mengaye.pro@gmail.com

### Reports
- JSON report: `k6-results/summary.json`
- HTML report: `k6-results/summary.html`

**Deliverables:**
- ✅ K6 performance test scripts
- ✅ Test assertions
- ✅ JSON reports
- ✅ Grafana visualizations

## 📊 Evaluation Criteria

### Phase 1 (30%)
- Completeness and accuracy of test cases
- Quality of test execution and reporting

### Phase 2 (40%)
- Adherence to automation best practices (POM, DDT)
- Script readability and maintainability
- Successful Cypress Cloud execution
- Engagement with instructors

### Phase 3 (30%)
- Accuracy of K6 test scripts
- Validity of test assertions
- Detailed test reports
- Grafana visualization insights

## 🎓 Learning Outcomes

This project demonstrates proficiency in:
- Manual testing and test management
- Test case design and execution
- Automation testing with Cypress
- Page Object Model design pattern
- Data-driven testing
- Performance testing with K6
- Test reporting and visualization
- Agile project management with Jira

## 📧 Instructor Contacts

- erkuandlove@gmail.com
- mengaye.pro@gmail.com

## 🔗 Useful Links

- [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com)
- [Cypress Documentation](https://docs.cypress.io)
- [K6 Documentation](https://k6.io/docs/)
- [Grafana Documentation](https://grafana.com/docs/)

## 📝 Notes

- Make sure OrangeHRM demo site is accessible before running tests
- Adjust wait times in tests if needed based on network speed
- Review test data in fixtures before execution
- Check Cypress and K6 versions for compatibility

## ✅ Project Completion Checklist

### Phase 1
- [ ] Jira project created
- [ ] Tasks created in Jira
- [ ] Instructors invited to Jira
- [ ] Test cases created for Vacancies
- [ ] Test cases uploaded to TestLink
- [ ] Tests executed in TestLink
- [ ] Test report generated

### Phase 2
- [ ] Cypress installed and configured
- [ ] POM implemented
- [ ] DDT implemented
- [ ] All test scenarios automated
- [ ] Tests passing locally
- [ ] Mochawesome reports generated
- [ ] Cypress Cloud configured
- [ ] Tests running on Cypress Cloud
- [ ] Instructors invited to Cypress Cloud

### Phase 3
- [ ] K6 installed
- [ ] Performance test script created
- [ ] Parameterization implemented
- [ ] Assertions added
- [ ] Tests executed successfully
- [ ] JSON reports generated
- [ ] InfluxDB configured
- [ ] Grafana configured
- [ ] Dashboards created
- [ ] Instructors invited to Grafana

---

**Good luck with your QA Capstone Project! 🚀**
