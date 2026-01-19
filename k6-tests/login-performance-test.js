import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

// Custom metrics
const errorRate = new Rate('errors');

// Load test data
const credentials = JSON.parse(open('./test-data.json'));

// Test configuration
export const options = {
  stages: [
    { duration: '30s', target: 10 },  // Ramp-up to 10 users
    { duration: '1m', target: 10 },   // Stay at 10 users
    { duration: '30s', target: 20 },  // Ramp-up to 20 users
    { duration: '1m', target: 20 },   // Stay at 20 users
    { duration: '30s', target: 0 },   // Ramp-down to 0 users
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'], // 95% of requests should be below 2s
    http_req_failed: ['rate<0.1'],     // Error rate should be less than 10%
    errors: ['rate<0.1'],              // Custom error rate should be less than 10%
  },
};

export default function () {
  // Select random credentials from test data
  const credential = credentials[Math.floor(Math.random() * credentials.length)];
  
  const url = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate';
  
  const payload = JSON.stringify({
    username: credential.username,
    password: credential.password,
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  // Make login request
  const response = http.post(url, payload, params);

  // Assertions
  const checkResult = check(response, {
    'status is 200 or 302': (r) => r.status === 200 || r.status === 302,
    'response time < 2000ms': (r) => r.timings.duration < 2000,
    'response time < 1000ms': (r) => r.timings.duration < 1000,
    'no server errors': (r) => r.status < 500,
  });

  // Track errors
  errorRate.add(!checkResult);

  // Think time
  sleep(1);
}

export function handleSummary(data) {
  return {
    'k6-results/summary.json': JSON.stringify(data),
    'k6-results/summary.html': htmlReport(data),
  };
}

function htmlReport(data) {
  const metrics = data.metrics;
  
  return `
<!DOCTYPE html>
<html>
<head>
  <title>K6 Performance Test Report</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
    .container { max-width: 1200px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; }
    h1 { color: #333; border-bottom: 3px solid #7d64ff; padding-bottom: 10px; }
    .metric { background: #f9f9f9; padding: 15px; margin: 10px 0; border-left: 4px solid #7d64ff; }
    .metric-name { font-weight: bold; color: #555; }
    .metric-value { font-size: 24px; color: #7d64ff; margin: 5px 0; }
    .pass { color: green; }
    .fail { color: red; }
  </style>
</head>
<body>
  <div class="container">
    <h1>QA Capstone Project - K6 Performance Test Report</h1>
    <h2>Login Module Performance Test</h2>
    
    <div class="metric">
      <div class="metric-name">Total Requests</div>
      <div class="metric-value">${metrics.http_reqs?.values?.count || 0}</div>
    </div>
    
    <div class="metric">
      <div class="metric-name">Average Response Time</div>
      <div class="metric-value">${metrics.http_req_duration?.values?.avg?.toFixed(2) || 0} ms</div>
    </div>
    
    <div class="metric">
      <div class="metric-name">95th Percentile Response Time</div>
      <div class="metric-value">${metrics.http_req_duration?.values?.['p(95)']?.toFixed(2) || 0} ms</div>
    </div>
    
    <div class="metric">
      <div class="metric-name">Error Rate</div>
      <div class="metric-value">${((metrics.http_req_failed?.values?.rate || 0) * 100).toFixed(2)}%</div>
    </div>
    
    <div class="metric">
      <div class="metric-name">Requests Per Second</div>
      <div class="metric-value">${metrics.http_reqs?.values?.rate?.toFixed(2) || 0}</div>
    </div>
    
    <div class="metric">
      <div class="metric-name">Virtual Users (Peak)</div>
      <div class="metric-value">${metrics.vus_max?.values?.max || 0}</div>
    </div>
  </div>
</body>
</html>
  `;
}
