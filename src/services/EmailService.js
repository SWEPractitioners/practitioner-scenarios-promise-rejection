/**
 * Email Service
 * 
 * BUG: Bu serviste unhandled promise rejection problemi var.
 * Görevi: Yakalanmayan promise hatalarını düzeltin.
 */

class EmailService {
  constructor() {
    this.sentEmails = [];
    this.failedEmails = [];
    this.smtpConnected = true;
  }
  
  // Simulated SMTP connection (randomly fails)
  async connectToSmtp() {
    await this.delay(10);
    if (Math.random() < 0.3) {
      throw new Error('SMTP connection failed');
    }
    return true;
  }
  
  // BUG: Promise rejection yakalanmıyor!
  async sendEmail(to, subject, body) {
    console.log(`Queueing email to ${to}...`);
    
    // BUG: Bu promise await edilmiyor ve hata yakalanmıyor!
    this.deliverEmail(to, subject, body);
    
    // Kullanıcıya hemen "başarılı" dönüyor ama email aslında gönderilmemiş olabilir
    console.log('Email queued successfully!');
    return { success: true, message: 'Email queued' };
  }
  
  // Bu metod hata fırlatabilir ama hiç yakalanmıyor
  async deliverEmail(to, subject, body) {
    await this.connectToSmtp();
    
    await this.delay(50);
    
    // Simulate delivery (can fail)
    if (Math.random() < 0.2) {
      throw new Error('Email delivery failed');
    }
    
    this.sentEmails.push({ to, subject, sentAt: new Date() });
    console.log(`✓ Email delivered to ${to}`);
  }
  
  // BUG: Birden fazla email gönderilirken hatalar kayboluyor
  async sendBulkEmails(emails) {
    console.log(`Sending ${emails.length} emails...`);
    
    // BUG: Promise.all kullanılmıyor ve hatalar yakalanmıyor
    emails.forEach(email => {
      // Bu promise'ler fire-and-forget şeklinde!
      this.deliverEmail(email.to, email.subject, email.body);
    });
    
    console.log('All emails queued!');
    return { success: true, count: emails.length };
  }
  
  // BUG: Callback tarzı kod async/await ile düzgün entegre değil
  async sendWithCallback(to, subject, body, callback) {
    // Bu hata callback'e ulaşmaz!
    this.deliverEmail(to, subject, body)
      .then(() => callback(null, 'sent'))
      .catch(err => {
        // Bu catch bloğu çalışsa da callback çağrılmıyor
        console.error('Error in background');
      });
    
    // Hemen return ediyor
    return 'processing';
  }
  
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
  getStats() {
    return {
      sent: this.sentEmails.length,
      failed: this.failedEmails.length
    };
  }
  
  // HINT: Nasıl düzeltilir?
  // 1. Tüm promise'leri await edin
  // 2. try-catch kullanın
  // 3. Promise.all ile birden fazla promise'i handle edin
  // 4. .catch() ile promise chain'lerini düzgün handle edin
}

module.exports = EmailService;
