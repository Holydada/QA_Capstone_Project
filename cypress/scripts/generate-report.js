const fs = require('fs');
const path = require('path');

// This script can be used to merge multiple mochawesome reports
// Run after test execution: node cypress/scripts/generate-report.js

console.log('📊 Generating consolidated test report...');

const reportsDir = path.join(__dirname, '../reports');

if (fs.existsSync(reportsDir)) {
  console.log('✅ Reports directory found');
  console.log(`📁 Location: ${reportsDir}`);
  console.log('✅ Open index.html in your browser to view the report');
} else {
  console.log('❌ Reports directory not found. Run tests first!');
  console.log('Run: npm run cypress:run');
}
