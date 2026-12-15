# Jejak Air di Gambut Sabangau — Scrollytelling

Konsep tampilan: **digit akhir NIM 9 — Cerita Data (Scrollytelling)**. Target pengguna: publik umum.

## Dataset resmi
Letakkan CSV resmi 192 pengamatan yang dibagikan dosen pada:

`public/data/sabangau_sample.csv`

Dataset tidak disertakan di paket kode ini karena file CSV resmi tidak ada pada lampiran yang diterima saat pembuatan proyek. Jangan mengganti dengan data buatan. Parser mendukung angka desimal dengan koma di dalam tanda kutip, misalnya `"-0,4335104895"`.

## Menjalankan lokal
1. Install Node.js versi LTS.
2. Ekstrak ZIP dan buka folder proyek di terminal.
3. Jalankan `npm install`.
4. Pastikan dataset resmi ada di `public/data/sabangau_sample.csv`.
5. Jalankan `npm run dev`, lalu buka URL lokal yang ditampilkan Vite.
6. Jalankan `npm run build` untuk memeriksa build produksi.

## Deploy GitHub + Vercel
1. Buat repository GitHub publik, lalu upload seluruh isi folder ini.
2. Di Vercel, pilih **Add New Project** dan import repository tersebut.
3. Framework preset: Vite; Build Command: `npm run build`; Output Directory: `dist`.
4. Deploy. Pastikan URL publik dapat dibuka tanpa login.

## Fitur
- W1: CSV dimuat di browser, grafik time-series dan tabel data, nilai hilang ditandai.
- W2: interpolasi linier dan moving average (k=5), layer hasil tersedia di grafik.
- W3: uji imputasi dengan menyembunyikan sekitar 10% data valid, RMSE dan MAPE.
- W4: regresi linier 14 nilai valid terakhir untuk proyeksi h=4.
- W5: empat kelas risiko, aturan dan rekomendasi transparan.
- W6: metodologi, rujukan, asumsi dan disclaimer.
- Scrollytelling: narasi bab dan grafik sticky yang mengikuti scroll; responsif mobile/desktop.

## Metode dan keterbatasan
Moving average menggunakan nilai valid yang ada dalam jendela simetris k=5, lalu interpolasi linier sebagai fallback jika tepi deret masih kosong. Evaluasi memakai pseudo-random generator ber-seed untuk hasil yang dapat direproduksi. MAPE tidak dihitung pada nilai aktual nol. Forecast merupakan regresi linier sederhana, bukan ARIMA/LSTM/GRU. Klasifikasi risiko adalah aturan akademik buatan proyek, bukan PFVI resmi.

## Referensi
- Mahdiyasa et al. (2025). *Ecological Informatics*. https://doi.org/10.1016/j.ecoinf.2025.103532
- Taufik et al. (2022). *Agricultural and Forest Meteorology*.
- Syam’ani (2025). *Pemrosesan Citra Penginderaan Jauh Berbasis Python dan Google Earth Engine, Vol. 1: Fundamentals*. ULM Press. Bab II.E–F, III.D, III.H, III.J.
- PP No. 57 Tahun 2016 (ambang muka air tanah −0,4 m sebagaimana dirujuk dalam soal UAS).

## Ringkasan hasil
Nilai RMSE/MAPE terbaik akan dihitung dari dataset resmi saat aplikasi dijalankan; tidak dicantumkan sebagai angka statis agar tidak mengarang hasil.
