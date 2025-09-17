#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Buyer Lead Intake App Setup...\n');

const checks = [
  {
    name: 'Backend package.json',
    path: './backend/package.json',
    type: 'file'
  },
  {
    name: 'Frontend package.json', 
    path: './frontend/package.json',
    type: 'file'
  },
  {
    name: 'Backend .env',
    path: './backend/.env',
    type: 'file'
  },
  {
    name: 'Frontend .env.local',
    path: './frontend/.env.local', 
    type: 'file'
  },
  {
    name: 'Prisma schema',
    path: './backend/prisma/schema.prisma',
    type: 'file'
  },
  {
    name: 'Backend app.js',
    path: './backend/app.js',
    type: 'file'
  },
  {
    name: 'Frontend App.js',
    path: './frontend/src/App.js',
    type: 'file'
  },
  {
    name: 'API service',
    path: './frontend/src/services/api.js',
    type: 'file'
  },
  {
    name: 'Startup script',
    path: './start.sh',
    type: 'file'
  }
];

let allPassed = true;

checks.forEach(check => {
  const exists = fs.existsSync(check.path);
  const status = exists ? '✅' : '❌';
  console.log(`${status} ${check.name}: ${check.path}`);
  
  if (!exists) {
    allPassed = false;
  }
});

console.log('\n📋 Configuration Check:');

// Check backend port configuration
try {
  const backendEnv = fs.readFileSync('./backend/.env', 'utf8');
  const hasCorrectPort = backendEnv.includes('PORT=3001');
  console.log(`${hasCorrectPort ? '✅' : '❌'} Backend port configuration`);
  if (!hasCorrectPort) allPassed = false;
} catch (e) {
  console.log('❌ Backend .env file issue');
  allPassed = false;
}

// Check frontend API URL
try {
  const frontendEnv = fs.readFileSync('./frontend/.env.local', 'utf8');
  const hasCorrectAPI = frontendEnv.includes('REACT_APP_API_URL=http://localhost:3001/api');
  console.log(`${hasCorrectAPI ? '✅' : '❌'} Frontend API URL configuration`);
  if (!hasCorrectAPI) allPassed = false;
} catch (e) {
  console.log('❌ Frontend .env.local file issue');
  allPassed = false;
}

console.log('\n' + '='.repeat(50));

if (allPassed) {
  console.log('🎉 Setup verification PASSED!');
  console.log('\n📝 Next steps:');
  console.log('1. Ensure MySQL is running on localhost:8889');
  console.log('2. Run: npm run setup');
  console.log('3. Run: npm start');
  console.log('\n🌐 Access your app at:');
  console.log('   Frontend: http://localhost:3008');
  console.log('   Backend:  http://localhost:3001');
} else {
  console.log('❌ Setup verification FAILED!');
  console.log('Please fix the issues above before proceeding.');
}

console.log('\n' + '='.repeat(50));