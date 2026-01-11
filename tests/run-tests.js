const EmailService = require('../src/services/EmailService');

let unhandledRejections = [];

// Track unhandled rejections
process.on('unhandledRejection', (reason, promise) => {
  unhandledRejections.push(reason.message);
});

async function runTests() {
  console.log('🧪 Running Promise Rejection Tests...\n');
  
  let passed = 0;
  let failed = 0;
  
  // Test 1: Single email should properly handle errors
  console.log('Test 1: Single email with proper error handling');
  {
    unhandledRejections = [];
    const service = new EmailService();
    
    let errorHandled = false;
    try {
      const result = await service.sendEmail('test@example.com', 'Test', 'Body');
      // Wait for background operations
      await new Promise(r => setTimeout(r, 200));
      
      // Check if any unhandled rejections occurred
      if (unhandledRejections.length === 0) {
        console.log('✅ PASS: No unhandled rejections\n');
        passed++;
        errorHandled = true;
      }
    } catch (error) {
      // If error is thrown and caught here, that's also good
      console.log('✅ PASS: Error properly thrown and caught\n');
      passed++;
      errorHandled = true;
    }
    
    if (!errorHandled && unhandledRejections.length > 0) {
      console.log('❌ FAIL: Unhandled promise rejection detected');
      console.log(`   Rejections: ${unhandledRejections.join(', ')}\n`);
      failed++;
    }
  }
  
  // Test 2: Bulk email should handle all errors
  console.log('Test 2: Bulk email with proper error handling');
  {
    unhandledRejections = [];
    const service = new EmailService();
    
    try {
      await service.sendBulkEmails([
        { to: 'a@test.com', subject: 'Test 1', body: 'Body 1' },
        { to: 'b@test.com', subject: 'Test 2', body: 'Body 2' },
        { to: 'c@test.com', subject: 'Test 3', body: 'Body 3' },
      ]);
      
      // Wait for all background operations
      await new Promise(r => setTimeout(r, 500));
      
      if (unhandledRejections.length === 0) {
        console.log('✅ PASS: Bulk email handled all errors\n');
        passed++;
      } else {
        console.log('❌ FAIL: Unhandled rejections in bulk email');
        console.log(`   Rejections: ${unhandledRejections.join(', ')}\n`);
        failed++;
      }
    } catch (error) {
      // Error thrown and caught - good
      console.log('✅ PASS: Bulk error properly thrown\n');
      passed++;
    }
  }
  
  // Test 3: Return value should reflect actual status
  console.log('Test 3: Return value should reflect actual delivery status');
  {
    const service = new EmailService();
    
    let actuallyDelivered = false;
    let reportedSuccess = false;
    
    try {
      const result = await service.sendEmail('test@example.com', 'Test', 'Body');
      reportedSuccess = result.success;
      
      // Wait for delivery
      await new Promise(r => setTimeout(r, 200));
      actuallyDelivered = service.getStats().sent > 0 || service.getStats().failed > 0;
      
      // The result should match reality
      // If it says success but we don't know the actual result, that's a bug
      if (reportedSuccess && !actuallyDelivered && unhandledRejections.length > 0) {
        console.log('❌ FAIL: Reported success but delivery status unknown');
        console.log('   (fire-and-forget pattern detected)\n');
        failed++;
      } else {
        console.log('✅ PASS: Return value reflects actual status\n');
        passed++;
      }
    } catch (error) {
      console.log('✅ PASS: Error properly propagated\n');
      passed++;
    }
  }
  
  console.log(`📊 Results: ${passed}/3 tests passed`);
  
  if (failed > 0) {
    console.log('\n💡 Hint: Always await your promises and use try-catch.');
    console.log('   For fire-and-forget operations, at least log errors.');
    console.log('   Use Promise.all() for multiple concurrent promises.');
    process.exit(1);
  } else {
    console.log('\n🎉 All tests passed! Great job handling promise rejections!');
    process.exit(0);
  }
}

runTests();
