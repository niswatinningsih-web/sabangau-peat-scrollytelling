# Jejak Air di Gambut Sabangau — Scrollytelling

- **Konsep Tampilan:** Digit akhir NIM 9 — **Cerita Data (_Scrollytelling_)**
- **Target Pengguna:** Publik umum
- **Live Aplikasi (Vercel):** [https://sabangau-peat-scrollytelling.vercel.app](https://sabangau-peat-scrollytelling.vercel.app)
- **Repositori GitHub:** [https://github.com/niswatinningsih-web/sabangau-peat-scrollytelling](https://github.com/niswatinningsih-web/sabangau-peat-scrollytelling)

## Dataset Resmi

Dataset pengamatan harian lahan gambut Sabangau, Kalimantan Tengah (192 pengamatan) tersimpan di:

`public/data/sabangau_sample.csv`

Parser di browser mendukung format angka desimal dengan koma di dalam tanda kutip (contoh: `"-0,4335104895"`) serta menandai kekosongan data alami pada **Hari ke-114 hingga 116** (`Water Table`, `Soil Moisture`, `Rainfall`) dan **Hari ke-145** (`Temperature`).

## Tangkapan Layar Aplikasi

### 1. Halaman Pembuka (_Hero Section_)

![Halaman Pembuka](docs/halaman-pembuka.png)

### 2. Narasi Bergulir (_Scrollytelling_) & Grafik Deret Waktu

![Grafik Scrollytelling](docs/grafik-scrollytelling.png)

### 3. Lab Evaluasi Imputasi & Klasifikasi Risiko

![Lab Evaluasi dan Risiko](docs/lab-evaluasi-dan-risiko.png)

## Menjalankan Lokal

1. Install Node.js versi LTS.
2. Clone repositori ini dan buka folder proyek di terminal.
3. Jalankan `npm install`.
4. Pastikan dataset resmi ada di `public/data/sabangau_sample.csv`.
5. Jalankan `npm run dev`, lalu buka URL lokal yang ditampilkan Vite.
6. Jalankan `npm run build` untuk memeriksa build produksi.

## Deploy GitHub + Vercel

1. Buat repository GitHub publik, lalu upload seluruh isi folder ini.
2. Di Vercel, pilih **Add New Project** dan import repository tersebut.
3. Framework preset: Vite; Build Command: `npm run build`; Output Directory: `dist`.
4. Deploy dan pastikan URL publik dapat dibuka tanpa login.

## Fitur Wajib (W1–W6)

- **W1:** CSV dimuat di browser, grafik time-series dan tabel data interaktif, nilai hilang ditandai.
- **W2:** Interpolasi linier dan moving average ($k=5$), layer hasil tersedia di grafik.
- **W3:** Uji imputasi dengan menyembunyikan sekitar 10% data valid (`seed 43`), menghitung RMSE dan MAPE.
- **W4:** Regresi linier 14 nilai valid terakhir untuk proyeksi $h=4$ langkah ke depan.
- **W5:** Empat kelas risiko (`Rendah`, `Sedang`, `Tinggi`, `Ekstrem`), aturan dan rekomendasi transparan.
- **W6:** Metodologi, rujukan, asumsi, dan disclaimer resmi.
- **Scrollytelling:** Narasi bab dari periode basah ke kering dan grafik _sticky_ yang mengikuti scroll; responsif mobile/desktop.

---

## Ringkasan Satu Halaman (Hasil, Aturan Risiko & Keterbatasan)

### 1. Metode Imputasi Terbaik (Evaluasi RMSE & MAPE)

Berdasarkan pengujian simulasi acak 10% data valid (`seed 43`, $n = 19$ titik uji) pada aplikasi:

| Variabel                    | Metode Imputasi            |    RMSE    |     MAPE     |
| :-------------------------- | :------------------------- | :--------: | :----------: |
| **Muka Air Tanah (`wt`)**   | **Interpolasi Linier**     | **0,0281** |  **2,52%**   |
| Muka Air Tanah (`wt`)       | Moving Average ($k=5$)     |   0,0338   |    3,24%     |
| **Kelembapan Tanah (`sm`)** | **Interpolasi Linier**     | **2,5170** |  **2,05%**   |
| Kelembapan Tanah (`sm`)     | Moving Average ($k=5$)     |   3,0205   |    2,99%     |
| **Curah Hujan (`rain`)**    | **Interpolasi Linier**     | **0,0177** |   1173,03%   |
| Curah Hujan (`rain`)        | Moving Average ($k=5$)     |   0,0187   | **1034,82%** |
| Suhu (`temp`)               | Interpolasi Linier         |   1,2386   |    2,88%     |
| **Suhu (`temp`)**           | **Moving Average ($k=5$)** | **1,1739** |  **2,84%**   |

- **Kesimpulan:** **Interpolasi Linier** merupakan metode terbaik untuk variabel hidrologi utama (**muka air tanah** dan **kelembapan tanah**) karena menghasilkan nilai RMSE dan MAPE paling rendah. Karakter perubahan tinggi muka air tanah harian yang berlangsung kontinu antartitik membuat pendekatan garis lurus antarhari lebih akurat dibanding perataan jendela sekitar. _(Catatan: Nilai MAPE pada curah hujan tampak tinggi karena sebagian besar nilai aktual curah hujan bernilai 0 atau mendekati 0)._

### 2. Aturan Klasifikasi Risiko

Aturan disusun berdasarkan ambang kritis muka air tanah **$-0,40\text{ m}$** (PP No. 57 Tahun 2016) dan dikombinasikan dengan kelembapan tanah (`SM`):

| Kelas       | Aturan Penentuan                                                                        | Rekomendasi Tindakan                                            |
| :---------- | :-------------------------------------------------------------------------------------- | :-------------------------------------------------------------- |
| **Rendah**  | $\text{WT} \ge -0,40\text{ m}$                                                          | Pemantauan rutin sensor dan perawatan sekat kanal.              |
| **Sedang**  | $-0,70 \le \text{WT} < -0,40\text{ m}$ dan $\text{SM} \ge 45\%$                         | Patroli harian ditingkatkan; cek pompa air/embung.              |
| **Tinggi**  | $\text{WT} < -0,70\text{ m}$ atau ($\text{WT} < -0,40\text{ m}$ dan $\text{SM} < 45\%$) | Siagakan regu pemadam/MPA dan larang pembakaran terbuka.        |
| **Ekstrem** | $\text{WT} < -0,90\text{ m}$ atau $\text{SM} < 30\%$                                    | Siaga penuh, _rewetting_ intensif, dan batasi akses area rawan. |

### 3. Metode dan Keterbatasan

- Moving average menggunakan nilai valid dalam jendela simetris $k=5$, dengan interpolasi linier sebagai _fallback_ jika tepi deret masih kosong. Evaluasi memakai _pseudo-random generator_ ber-seed (`seed 43`) agar hasil dapat direproduksi, dan MAPE tidak dihitung pada nilai aktual nol.
- Proyeksi $h=4$ merupakan regresi linier sederhana dari 14 titik terakhir, bukan model deret waktu penuh seperti ARIMA, LSTM, atau GRU.
- Klasifikasi risiko adalah aturan akademik buatan proyek, bukan indeks PFVI resmi. **Aplikasi ini ditujukan untuk simulasi akademik dan edukasi publik, bukan alat peringatan dini resmi instansi pemerintah.**

## Referensi & Pustaka

- Mahdiyasa et al. (2025). _Ecological Informatics_. https://doi.org/10.1016/j.ecoinf.2025.103532
- Taufik et al. (2022). _Agricultural and Forest Meteorology_.
- Syam’ani (2025). _Pemrosesan Citra Penginderaan Jauh Berbasis Python dan Google Earth Engine, Vol. 1: Fundamentals_. ULM Press. Bab II.E–F, III.D, III.H, III.J.
- PP No. 57 Tahun 2016 (ambang muka air tanah $-0,4\text{ m}$ sebagaimana dirujuk dalam soal UAS).
- Pustaka perangkat lunak: React, Vite, Chart.js / pustaka grafik web, dan Vercel Hosting.
