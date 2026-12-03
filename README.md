# Demo GitHub Copilot Fusion

Satu cerita: `fibonacci.py` awalnya dipakai di terminal. Sekarang pipeline juga
butuh JSON, lalu butuh streaming untuk mulai memproses angka sebelum perhitungan
selesai. Tiga tugas itu menunjukkan kapan **Single**, **Cascade**, dan
**Critique** masuk akal.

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
