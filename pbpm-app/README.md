# SiMahasiswa - Aplikasi Informasi Akademik Mahasiswa

> Tugas UAS PBPM 16 - Pemrograman Berbasis Platform Mobile
> Dibuat dengan React Native + Expo (Expo Router)

---

## 👨‍🎓 Informasi Mahasiswa

| Field | Isi |
|-------|-----|
| Nama | [ISI NAMA ANDA] |
| NPM | [ISI NPM ANDA] |
| Program Studi | Teknik Informatika |
| Mata Kuliah | Pemrograman Berbasis Platform Mobile |

---

## 📱 Halaman Aplikasi (6 Halaman)

| No | Halaman | Deskripsi |
|----|---------|-----------|
| 1 | **Splash Screen** | Halaman pembuka animasi dengan logo dan nama aplikasi |
| 2 | **Login** | Halaman autentikasi dengan NPM dan Password |
| 3 | **Home/Beranda** | Dashboard utama dengan menu, jadwal hari ini, pengumuman |
| 4 | **Jadwal Kuliah** | Jadwal per hari dengan detail mata kuliah |
| 5 | **Nilai Akademik** | Rekap nilai dan IPK dengan visualisasi |
| 6 | **Profil & Pengaturan** | Info mahasiswa, pengaturan notifikasi, tema |
| 7 | **Detail Pengumuman** | Halaman detail pengumuman (dynamic route) |

---

## 🚀 Cara Menjalankan Aplikasi

### Prasyarat
- Node.js versi 18 atau lebih baru
- npm atau yarn
- Expo CLI (`npm install -g expo-cli`)
- Akun Expo (untuk EAS Build)

### Langkah 1: Clone Repository
```bash
git clone https://github.com/[USERNAME]/pbpm-simahasiswa.git
cd pbpm-simahasiswa
```

### Langkah 2: Install Dependencies
```bash
npm install
```

### Langkah 3: Jalankan di Development
```bash
# Jalankan Expo Dev Server
npx expo start

# Scan QR dengan Expo Go app (Android/iOS)
# Atau tekan 'a' untuk Android Emulator
# Atau tekan 'i' untuk iOS Simulator
```

### Cara Login Demo
- **NPM:** `2021010001`
- **Password:** `password123`

---

## 🏗️ Build APK dengan EAS

### Prasyarat EAS
```bash
# Install EAS CLI
npm install -g eas-cli

# Login ke Expo
eas login

# Konfigurasi project (sudah ada di eas.json)
eas build:configure
```

### Build APK (Preview)
```bash
# Build APK untuk testing (tidak perlu Play Store)
eas build --platform android --profile preview

# Atau build production APK
eas build --platform android --profile production
```

### Alternatif: Build Lokal
```bash
# Install Android SDK dan set ANDROID_HOME
# Jalankan:
npx expo run:android --variant release
```

> 💡 **Tips:** Gunakan EAS Build (cloud) agar tidak perlu setup Android SDK di komputer lokal. Gratis untuk penggunaan terbatas.

---

## 📂 Struktur Project

```
pbpm-simahasiswa/
├── app/                        # Halaman aplikasi (Expo Router)
│   ├── _layout.tsx             # Root layout & navigation
│   ├── index.tsx               # Splash Screen
│   ├── login.tsx               # Halaman Login
│   ├── (tabs)/                 # Tab Navigation
│   │   ├── _layout.tsx         # Tab bar config
│   │   ├── home.tsx            # Beranda/Dashboard
│   │   ├── jadwal.tsx          # Jadwal Kuliah
│   │   ├── nilai.tsx           # Nilai Akademik
│   │   └── profil.tsx          # Profil & Pengaturan
│   └── detail/
│       └── [id].tsx            # Detail Pengumuman
├── constants/
│   ├── Colors.ts               # Warna & Spacing
│   └── Data.ts                 # Data dummy mahasiswa
├── app.json                    # Konfigurasi Expo
├── eas.json                    # Konfigurasi EAS Build
├── package.json
└── README.md
```

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Versi | Fungsi |
|-----------|-------|--------|
| React Native | 0.76 | Framework utama |
| Expo | ~52.0 | Platform & tooling |
| Expo Router | ~4.0 | File-based navigation |
| TypeScript | ^5.3 | Type safety |
| EAS Build | Latest | Kompilasi APK cloud |

---

## 📋 Fitur Aplikasi

- ✅ **Splash Screen** dengan animasi fade + scale
- ✅ **Login** dengan validasi dan feedback shake animation
- ✅ **Bottom Tab Navigation** dengan 4 tab utama
- ✅ **Dashboard** dengan menu grid, jadwal hari ini, pengumuman
- ✅ **Jadwal Kuliah** per hari dengan filter interaktif
- ✅ **Rekap Nilai** dengan IPK gauge, filter semester, tabel nilai
- ✅ **Profil Mahasiswa** dengan info lengkap + pengaturan toggle
- ✅ **Detail Pengumuman** dengan dynamic routing
- ✅ **Logout** dengan konfirmasi alert

---

## 🔗 Link

- **GitHub:** https://github.com/[USERNAME]/pbpm-simahasiswa
- **APK Appetize:** https://appetize.io/app/[YOUR_APP_LINK]
- **Video Demo:** https://youtube.com/[YOUR_VIDEO] atau https://drive.google.com/[YOUR_LINK]

---

## 📝 Cara Upload ke Appetize.io

1. Download file APK dari EAS Build (link dikirim ke email)
2. Buka https://appetize.io
3. Klik "Get Started" atau "Upload"
4. Upload file `.apk` 
5. Pilih device Android
6. Salin link yang diberikan

---

*Dibuat untuk memenuhi tugas UAS Mata Kuliah Pemrograman Berbasis Platform Mobile (PBPM 16)*
