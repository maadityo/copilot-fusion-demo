# Copilot Fusion demos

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

## TypeScript fixture demo: a ten-minute developer demo

A synthetic TypeScript fixture for developers and technical architects. **The
starting implementation on `main` is intentionally buggy.** Two baseline tests
pass but do not cover explicit zero. This is demo code, not a checkout library.

### Setup and exact command

Use Node.js 24.12+ (below 27) and npm; preparation was verified with Node.js
26.13.0 and npm 11.20.0. Dependencies are exact-pinned in `package.json` and
`package-lock.json`. Node runs TypeScript directly; `tsc` checks types separately.

```sh
npm ci
npm run test:total
npm run typecheck
```

`npm run test:total` is the real focused command: Node's test runner selects
tests whose names contain `calculateTotal`. Initially: **2 pass**. Keep the
`calculateTotal` prefix on new tests. No web server, UI, cloud resource, or secret
is needed.

Files: `src/calculateTotal.ts` is the implementation;
`test/calculateTotal.test.ts` contains the baseline tests.

### Contract and deliberate defect (presenter spoilers)

```ts
export function calculateTotal(subtotal: number, discountPercent?: number): number;
```

Absent discount defaults to 10%; explicit `0` means no discount; `100` means zero
total. Inputs are valid. Tax, shipping, rounding, validation, and UI are out of
scope. The starting implementation must remain:

```ts
const discount = discountPercent || 10;
return subtotal * (1 - discount / 100);
```

Baseline: `(200, omitted) = 180` and `(200, 25) = 150`.
Live additions: `(200, 0) = 200` and `(200, 100) = 0`.
Before the fix, zero returns **180**, so expect **3 pass, 1 fail**; the 100% case
already passes. Replace only `||` with `??`; then expect **4 pass**.
Never commit the live fix or regression tests to the default starting fixture.

### Ten-minute presenter guide

Before the meeting, create a fresh disposable clone of this private repository
with an authorized account, run setup, and open it in a current Copilot client.
Confirm Fusion is available under your plan and administrator policies. Select
**Fusion Standard** in the model picker; don't pin an underlying model. Keep a
terminal visible. Avoid production/customer code and don't project private
billing details.

| Time | Action and message |
| --- | --- |
| 0:00-1:00 | State the contract and three benefits: cost efficiency, less manual model selection, and quality checks when warranted. This is a workflow illustration, not a savings benchmark. |
| 1:00-2:00 | Show the small fixture and run `npm run test:total`: two green tests don't establish full correctness. Explain that Fusion, not a prompt, determines actual routing. |
| 2:00-4:00 | Run prompt 1 below. Show diagnosis and the added zero/100 tests; show the expected zero regression failure before permitting a fix. |
| 4:00-6:00 | Run prompt 2 below. Inspect the one-operator diff and the four passing focused tests. Run `npm run typecheck`. |
| 6:00-8:00 | Explain efficient routing versus manually choosing models for every step. Discuss Single, Cascade, and Critique using the official source; show actual model/step details only if surfaced by the client. |
| 8:00-10:00 | Walk through the worksheet below: observed versus illustrative usage, included allowance, seats, and overage. Close on verified behavior, not a promised price reduction. |

#### Prompt 1: diagnose and reproduce (copy/paste)

```text
Inspect src/calculateTotal.ts and test/calculateTotal.test.ts. Contract:
calculateTotal(subtotal: number, discountPercent?: number): number;
an omitted discount defaults to 10%, explicit 0 means no discount, and 100
means zero total. Inputs are valid; tax, shipping, rounding, validation and UI
are out of scope. Explain the defect. Preserve both baseline tests and add
focused calculateTotal-prefixed tests asserting (200, 0) === 200 and
(200, 100) === 0. Run npm run test:total and report the failure.
Do not change the implementation yet. Stop after reproducing the regression.
```

#### Prompt 2: fix and verify (copy/paste)

```text
Fix the reproduced calculateTotal defect with the smallest change: use nullish
defaulting instead of truthiness defaulting. Keep all four tests. Run
npm run test:total and npm run typecheck, inspect the diff, and explain why
omitted, 0, 25 and 100 retain the required behavior. Check for scope creep;
do not add tax, shipping, rounding, validation or UI. Do not commit or push.
Report actual command results, not assumed success.
```

These prompts request behavior and checks; they cannot force a particular model,
execution pattern, escalation, or multi-model review. Standard uses one model
per task. High/Max can add model calls when warranted, with potential extra
latency and usage. This tiny defect does **not** warrant an expensive escalation
just to stage a spectacle. If no routing trace is shown, say so; don't invent
one. Automated tests are evidence of these four cases, not proof of all behavior.

For another run, use another fresh disposable clone; do not reset a workspace
containing someone else's work. The remote `main` remains the buggy baseline.

### Honest cost worksheet

No measured AI usage or comparative savings are supplied by this repository.
Fill observed fields only from authorized usage/billing records. Usage can be
delayed; a blank display or unchanged counter is **not** zero consumption. Record
the reporting timestamp and reconcile later rather than waiting on stage.

| Item | Presenter entry / interpretation |
| --- | --- |
| Observed run | Not measured. Record account/billing scope, time window, client, effort level, surfaced models, input/output/cache usage and reported AI credits when available. |
| Comparison | Not measured. A fair comparison needs equivalent tasks, starting state, context/cache conditions, repeated runs and the same correctness bar. One run cannot establish typical savings. |
| Illustrative only | Suppose approach A uses **100 arbitrary units** and B uses **70 arbitrary units**. Difference: 30 units; `(100 - 70) / 100 = 30%`. These are not measured tokens, AI credits, dollars, a Fusion forecast, or a discount entitlement. |
| Included usage | Record the plan's current monthly allowance, pool scope, consumption by others, remaining allowance and reset date. Included credits are part of the subscription, not proof that metered work has no cost. |
| Seats / subscription | Record assigned seats and contracted seat/subscription charges separately. Lower consumption does not automatically lower seat charges. Check individual-plan terms separately from organization/enterprise pools. |
| Overage | Record actual billable usage after applicable included credits and any paid-usage/budget controls, at current published rates. If paid usage is blocked, work may stop instead of generating overage. |
| Promotions | Recheck eligibility, expiration, rates and contractual terms immediately before presenting. Never assume a permanent or automatic discount. |

For a simplified single-rate illustration only: if a shared billing period
consumes `U` AI credits and includes `I`, excess is `max(0, U - I)`. Apply current
rates/terms to billable excess, then account for subscription/seat charges
separately. Do not allocate an entire shared allowance to this one demo or
double-count it. Multi-model and cached-token costs require their actual rates.
Reduced usage inside an allowance may preserve capacity without changing the
invoice; it is not automatically cash savings.

Fusion aims to select efficient execution that meets the chosen quality bar.
It bills the models used rather than a separate Fusion fee; additional review
calls can consume more credits. **No specific savings are promised.** As checked
on 2026-11-17, the official Fusion page describes a temporary 30% model-cost
discount for paid plans through 2026-11-30. This is time-limited documentation,
not a promise for this audience; verify current eligibility and terms. It is
unrelated to the fictional 100-versus-70 worksheet and does not establish a
permanent Auto discount.

### Official sources (recheck before presenting)

- [About GitHub Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion):
  runtime routing, effort levels, Single/Cascade/Critique, availability,
  limitations and temporary promotion.
- [Models and pricing for GitHub Copilot](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing):
  model/token/cache rates and conversion to AI credits.
- [Usage-based billing for organizations and enterprises](https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing):
  included shared allowances, assigned licenses, paid usage and controls.
- [Usage-based billing for individuals](https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing):
  individual subscription allowances and additional usage.
- [Budgets for usage-based billing](https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/budgets):
  consumption budgets and enforced spending limits.
