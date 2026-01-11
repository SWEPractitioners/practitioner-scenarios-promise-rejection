const EmailService = require('./services/EmailService');

// Track unhandled rejections
let unhandledRejections = 0;
process.on('unhandledRejection', (reason, promise) => {
  unhandledRejections++;
  console.log('⚠️ Unhandled Rejection:', reason.message);
});

async function main() {
  const service = new EmailService();
  
  console.log('=== Sending Single Email ===\n');
  const result = await service.sendEmail('user@example.com', 'Test', 'Hello!');
  console.log('Result:', result);
  
  // Wait a bit to see if unhandled rejection occurs
  await new Promise(r => setTimeout(r, 200));
  
  console.log('\n=== Sending Bulk Emails ===\n');
  await service.sendBulkEmails([
    { to: 'a@test.com', subject: 'Test 1', body: 'Body 1' },
    { to: 'b@test.com', subject: 'Test 2', body: 'Body 2' },
    { to: 'c@test.com', subject: 'Test 3', body: 'Body 3' },
  ]);
  
  // Wait for background operations
  await new Promise(r => setTimeout(r, 500));
  
  console.log('\n=== Summary ===');
  console.log('Stats:', service.getStats());
  console.log('Unhandled rejections:', unhandledRejections);
  
  if (unhandledRejections > 0) {
    console.log('\n⚠️ Warning: There were unhandled promise rejections!');
    console.log('Emails may have silently failed without proper error handling.');
  }
}

main();
