# APEX GPT - Ultimate Version

AI chatbot dengan email verification & bug report system.

## 🚀 Fitur Baru

### ✅ Email Verification (EmailJS)
- Kode verifikasi 6 digit
- Kirim email otomatis saat signup
- Verifikasi real bukan simulasi

### ✅ Bug Report System
- Telepon langsung developer: **085267718086**
- WhatsApp developer dengan template
- Menu "Lapor Bug / Saran"

### ✅ UI Ultra Clean
- Tombol lebih besar (48px+)
- Touch-friendly semua
- Spacing lebih luas
- No bugs

## 📧 Setup EmailJS (PENTING!)

### Langkah 1: Daftar EmailJS

1. Buka https://www.emailjs.com/
2. Klik **Sign Up** (gratis)
3. Verifikasi email

### Langkah 2: Buat Email Service

1. Dashboard → **Email Services** → **Add New Service**
2. Pilih provider email (Gmail recommended):
   - Gmail
   - Outlook
   - Yahoo
   - dll
3. Connect email kamu
4. **Copy Service ID** (contoh: `service_abc123`)

### Langkah 3: Buat Email Template

1. Dashboard → **Email Templates** → **Create New Template**
2. Isi template:

```
Subject: Kode Verifikasi Apex GPT

Halo {{to_name}},

Kode verifikasi Apex GPT kamu adalah:

{{verification_code}}

Masukkan kode ini di halaman signup.

Terima kasih!
- Tim Apex GPT
```

3. **Copy Template ID** (contoh: `template_xyz789`)

### Langkah 4: Copy Public Key

1. Dashboard → **Account** → **General**
2. **Copy Public Key** (contoh: `YOUR_PUBLIC_KEY`)

### Langkah 5: Update script.js

Edit file `script.js` baris 5-6:

```javascript
// GANTI INI
emailjs.init("YOUR_PUBLIC_KEY"); // Ganti dengan public key

// DI BARIS 65-67
await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    // Service ID dan Template ID dari EmailJS
});
```

**Contoh setelah diganti:**
```javascript
emailjs.init("a1b2c3d4e5f6");

await emailjs.send('service_gmail123', 'template_verify456', {
    to_email: email,
    to_name: username,
    verification_code: code
});
```

## 📱 Deploy ke GitHub Pages

### Upload Files

1. Buka https://github.com/new
2. Nama: `apex-gpt`
3. Public
4. Create repository

Upload 4 file:
- `index.html`
- `style.css`
- `script.js`
- `README.md`

### Aktifkan Pages

1. Settings → Pages
2. Source: **main** branch
3. Save
4. Website: `https://USERNAME.github.io/apex-gpt/`

## 🎯 Testing Email

### Test Signup:

1. Buka website
2. Tab **Sign Up**
3. Isi:
   - Username: `testuser`
   - Email: **EMAIL KAMU SENDIRI**
   - Password: `123456`
   - Confirm: `123456`
4. Submit
5. Cek inbox email kamu
6. Masukkan kode 6 digit

### Kalau Email Tidak Masuk:

1. Cek spam folder
2. Cek EmailJS dashboard → **Logs**
3. Pastikan Service ID & Template ID benar
4. Pastikan Public Key benar

## 🔧 Fitur Lain

### Akun Pro (Bypass Verification):
```
Username: pro3333
Password: kalomauprobelisamarafi
```

### Bug Report:
- Menu sidebar → **Lapor Bug / Saran**
- Pilih:
  - **Telepon**: Langsung call ke 085267718086
  - **WhatsApp**: Kirim pesan template

### Limit Free:
- 50 chat / 5 jam
- Auto reset timer
- Popup upgrade kalau habis

## 🎨 Customize

### Ubah Nomor Developer:
File: `script.js` - Baris 10-12
```javascript
const WA_NUM = "6285267718086";
const DEV_PHONE = "tel:+6285267718086";
```

### Ubah Prompt AI:
File: `script.js` - Baris 8
```javascript
const SYSTEM_PROMPT = "Prompt custom...";
```

### Ubah Warna:
File: `style.css` - Baris 10-11
```css
--primary: #00d4ff;
--secondary: #a855f7;
```

## 🐛 Troubleshooting

### Email tidak terkirim:
- Cek EmailJS quota (gratis = 200 email/bulan)
- Verifikasi email di EmailJS
- Cek Service ID & Template ID
- Lihat browser console untuk error

### Tombol tidak bisa diklik:
- Refresh browser (Ctrl+Shift+R)
- Clear cache
- Test di browser lain

### AI tidak respon:
- Cek Puter.js API status
- Lihat browser console
- Test koneksi internet

## 📊 EmailJS Limits (Free Plan)

- ✅ 200 email/bulan
- ✅ 1 email service
- ✅ Unlimited templates
- ✅ Basic analytics

Upgrade ke paid untuk:
- 10,000+ email/bulan
- Multiple services
- Custom domain

## 🎬 Made by Rafi

**Developer Contact:**
- Phone: 085267718086
- WhatsApp: wa.me/6285267718086

---

**Powered by:**
- Puter.js (AI)
- EmailJS (Email)
- GitHub Pages (Hosting)
