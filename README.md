# Demo GitHub Copilot Fusion

Satu cerita: `fibonacci.py` awalnya dipakai di terminal. Sekarang pipeline juga
butuh JSON, lalu butuh streaming untuk mulai memproses angka sebelum perhitungan
selesai. Tiga tugas itu menunjukkan kapan **Single**, **Cascade**, dan
**Critique** masuk akal.

[Lompat ke Demo 2: Password Generator](#demo-2-password-generator)

## 0. Siapkan panggung

1. Buka folder repo ini di **GitHub Copilot app** dan terminal PowerShell.
   Mulai dari `fibonacci.py` yang belum punya `--json` atau `--ndjson`.
2. Jalankan `python .\fibonacci.py`. Tunjukkan output awal:
   `0 1 1 2 3 5 8 13 21 34`.
3. Klik pemilih model di bawah kotak prompt dan nyalakan **Copilot Fusion**.
   Katakan: "Saya pilih level effort. Fusion yang menentukan pola dan model
   untuk tiap permintaan."

Jalankan bagian **Copilot live** berurutan: langkah 3 memakai hasil `--json`
dari langkah 2. Perintah **simulasi** bisa dijalankan kapan saja, tanpa model
AI atau internet, dan tidak mengubah `fibonacci.py`.

## 1. Single: langsung selesaikan tugas sederhana

**Ucapkan:** "Saya cuma minta lima suku. Satu model cukup; tidak perlu putaran
review."

**Copilot live:** Pilih **Fusion Standard**, lalu kirim:

```text
Jalankan fibonacci.py untuk 5 suku dan tunjukkan outputnya.
Jangan ubah file apa pun.
```

Tunjukkan hasil `0 1 1 2 3`. Fusion Standard otomatis memilih satu model per
tugas; ini berbeda dari mematikan Fusion dan memilih model sendiri.

**Simulasi:** `python -B .\fusion_demo.py single`

## 2. Cascade: terima draf jika lolos, eskalasi jika gagal

**Ucapkan:** "Pipeline sekarang butuh JSON. Ini perubahan rutin dengan hasil
yang jelas. Model efisien bisa mencoba dulu. Kalau pengecekan mendeteksi draf
belum memenuhi syarat, tugas bisa diteruskan ke model yang lebih kuat."

**Copilot live:** Ganti ke **Fusion High** jika tersedia, lalu kirim:

```text
Tambahkan flag --json ke fibonacci.py untuk pipeline.
Tanpa flag, pertahankan output teks dan default 10 suku.
Dengan --json, 5 suku menghasilkan [0, 1, 1, 2, 3] dan 0 suku
menghasilkan []. Count negatif tetap ditolak dengan exit code nonzero.
Tambahkan dan jalankan tes CLI dengan unittest. Ubah hanya fibonacci.py
dan file tesnya.
```

Tunjukkan bahwa format lama dan dua hasil JSON sesuai kontrak:

```powershell
python .\fibonacci.py
python .\fibonacci.py 5 --json
python .\fibonacci.py 0 --json
```

**Simulasi dua kemungkinan:**

```powershell
python -B .\fusion_demo.py cascade-accept
python -B .\fusion_demo.py cascade-escalate
```

Run pertama menerima draf yang lolos. Run kedua sengaja memberi draf yang
mengembalikan `null` untuk nol suku. Pengecekan menolak draf itu dan simulasi
menunjukkan model yang lebih kuat menghasilkan `[]`. Tes CLI adalah bukti
perilaku kode, bukan bukti Fusion menjalankan Cascade.

## 3. Critique: review draf, lalu revisi

**Ucapkan:** "Pipeline berikutnya mau menerima setiap angka segera. Output
akhir bisa terlihat benar walaupun program diam sampai semua angka dihitung.
Review independen membantu menangkap masalah seperti ini."

**Copilot live:** Tetap di **Fusion High** setelah `--json` berfungsi, lalu kirim:

```text
Tambahkan --ndjson untuk streaming, satu angka JSON per baris.
Kirim dan flush tiap baris begitu angkanya tersedia, tanpa menampung
seluruh deret. Pertahankan format teks serta --json yang sudah ada.
Nol suku di mode streaming tidak boleh mencetak apa pun.
Jika --json dan --ndjson dipakai bersamaan, tolak dengan exit code
nonzero dan tulis pesan ke stderr, bukan stdout.
Tambahkan dan jalankan tes untuk perilaku ini. Ubah hanya fibonacci.py
dan file tesnya.
```

Tunjukkan lima angka pada lima baris, lalu konflik flag yang ditolak:

```powershell
python .\fibonacci.py 5 --ndjson
python .\fibonacci.py 5 --json --ndjson
$LASTEXITCODE
```

**Simulasi:** `python -B .\fusion_demo.py critique`

Draf dan revisi sama-sama bisa menghasilkan `0` sebagai baris pertama.
Bedanya, draf baru menyiapkan baris itu setelah membaca lima suku. Reviewer
menyoroti masalahnya; model awal merevisi, dan baris pertama siap setelah
satu suku saja.

## 4. Bedakan yang terlihat live dari ilustrasi

Lihat langkah dan model yang ditampilkan saat Fusion bekerja. Setelah respons
selesai, arahkan kursor ke label effort di bawah respons untuk melihat
model yang dipakai. Kalau UI tidak menunjukkan apakah ada eskalasi atau
review dan revisi, jangan menebak polanya dari jumlah model atau hasil tes.
Jalankan simulasi untuk memperlihatkan langkah yang tidak muncul live.

**Penutup:** "Single langsung mengerjakan tugas. Cascade mengecek apakah
draf cukup baik atau perlu naik ke model yang lebih kuat. Critique memberi
masukan supaya model awal bisa memperbaiki drafnya."

[Cara kerja Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion)
| [Memilih model di Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/choose-a-model)

## Demo 2: Password Generator

**Pembuka:** "Kalau tadi kita mengubah script yang sudah ada, sekarang kita
bikin aplikasi kecil dari nol. Tiga file saja, langsung jalan di browser."

### 1. Bangun di Fusion Standard

Untuk demo live, buka folder kosong di Copilot app supaya Copilot tidak
memakai contoh yang sudah jadi. Pilih **Fusion Standard** dan kirim:

```text
Buat Random Password Generator dengan index.html, style.css, dan script.js
saja. Gunakan HTML, CSS, dan JavaScript vanilla; jangan pakai npm, framework,
atau library. Aplikasi harus jalan saat index.html dibuka langsung.

Buat UI gelap yang tetap nyaman di layar ponsel. Tambahkan tombol Generate
password, slider panjang 6-24, dan checkbox uppercase, lowercase, angka,
dan simbol. Hasil hanya boleh berisi tipe yang dipilih, minimal satu
karakter dari tiap tipe. Kalau semua tipe mati, tampilkan pesan.
Tambahkan tombol Copy password dengan konfirmasi setelah berhasil, dan
indikator perkiraan kekuatan. Gunakan crypto.getRandomValues(), bukan
Math.random(), untuk memilih karakter.
```

Fusion Standard memilih satu model untuk tugas ini. Kalau tidak ingin
menunggu hasil live, buka contoh siap pakai dari folder repo:

```powershell
Invoke-Item .\password-generator\index.html
```

### 2. Tunjukkan hasilnya di browser

1. Klik **Generate password** dengan pengaturan awal. Tunjukkan hasil 16
   karakter, lalu klik **Copy password** dan lihat pesan konfirmasi.
2. Geser ke **6**, sisakan **Numbers**, lalu generate lagi. Hasilnya harus
   tepat enam digit dan indikator kekuatannya berubah.
3. Matikan **Numbers** juga. Aplikasi harus menjelaskan bahwa minimal satu
   tipe wajib dipilih, dan tombol Copy tidak boleh menyalin hasil lama.
4. Nyalakan semua tipe, geser ke **24**, lalu generate lagi. Persempit
   jendela browser untuk menunjukkan bahwa kontrol tetap bisa dipakai.

Pakai cek ini sebagai analogi **Cascade**: draf yang lolos bisa langsung
diterima; kalau gagal, model yang lebih kuat bisa mengambil alih. Cek di
browser ini menunjukkan perilaku aplikasi, bukan keputusan routing Fusion.

### 3. Naikkan ke Fusion High untuk review jika tersedia

**Ucapkan:** "Tampilannya sudah jalan. Sekarang saya mau periksa hal yang
gampang terlewat kalau cuma lihat layar."

```text
Review ketiga file tanpa mengedit dulu. Periksa pemilihan karakter tanpa
bias, kasus semua checkbox mati, clipboard yang ditolak browser, dan fokus
keyboard di layar sempit. Untuk tiap temuan, tunjukkan cara mereproduksi
dan usulkan perbaikan sekecil mungkin.
```

Kalau terlihat model lain meninjau draf lalu model awal merevisi, itu
contoh **Critique**. Meminta review atau memilih High saja bukan bukti
bahwa Fusion menjalankan pola itu. Pakai hanya password contoh saat demo.
