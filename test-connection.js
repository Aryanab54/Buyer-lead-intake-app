#!/usr/bin/env node

const http = require('http');
const { spawn } = require('child_process');

console.log('🔧 Testing Frontend-Backend Connection...\n');

// Start backend
console.log('📡 Starting Backend...');
const backend = spawn('npm', ['start'], { 
  cwd: './backend',
  stdio: 'pipe'
});

// Wait for backend to start
setTimeout(() => {
  // Test backend API
  const req = http.request({
    hostname: 'localhost',
    port: 3001,
    path: '/api/buyers',
    method: 'GET'
  }, (res) => {
    console.log(`✅ Backend API responding: ${res.statusCode}`);
    
    // Start frontend test
    console.log('🌐 Testing Frontend...');
    const frontend = spawn('npm', ['start'], { 
      cwd: './frontend',
      stdio: 'pipe'
    });
    
    setTimeout(() => {
      const frontendReq = http.request({
        hostname: 'localhost',
        port: 3008,
        path: '/',
        method: 'GET'
      }, (frontendRes) => {
        console.log(`✅ Frontend responding: ${frontendRes.statusCode}`);
        console.log('\n🎉 Connection test completed successfully!');
        console.log('📡 Backend: http://localhost:3001');
        console.log('🌐 Frontend: http://localhost:3008');
        
        // Cleanup
        backend.kill();
        frontend.kill();
        process.exit(0);
      });
      
      frontendReq.on('error', (err) => {
        console.log('❌ Frontend connection failed:', err.message);
        backend.kill();
        frontend.kill();
        process.exit(1);
      });
      
      frontendReq.end();
    }, 5000);
  });

  req.on('error', (err) => {
    console.log('❌ Backend connection failed:', err.message);
    backend.kill();
    process.exit(1);
  });

  req.end();
}, 5000);

// Handle cleanup on exit
process.on('SIGINT', () => {
  backend.kill();
  process.exit(0);
});