# Unhandled Promise Rejection - Practitioner Scenario

## 🎯 Senaryo

Async işlemlerde yakalanmayan hataları tespit edin. Uygulama sessizce başarısız oluyor.

## 📋 Belirtiler

- E-postalar bazen gönderilmiyor
- Kullanıcıya başarılı mesajı gösteriliyor ama e-posta gitmiyor
- Hata loglarında kayıt yok

## 🔧 Kurulum

```bash
npm install
```

## 🧪 Test

```bash
npm test
```

## 📝 Göreviniz

1. `src/services/EmailService.js` dosyasını inceleyin
2. Yakalanmayan promise rejection'ları bulun
3. Proper error handling ekleyin
4. Lokal'de `npm test` ile testlerin geçtiğinden emin olun
5. Main branch'e Pull Request açın - testler otomatik çalışacak

## 💡 İpucu

- Fire-and-forget pattern tehlikelidir
- Tüm promise'leri await edin veya .catch() ile handle edin
- Promise.all() ile birden fazla promise'i handle edin
- try-catch kullanın
