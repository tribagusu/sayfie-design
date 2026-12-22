Brief untuk Codex: generate dua still Tim untuk video onboarding Practise (Sayfie), tahap 1 dari 2.

## Tugas

Buat **dua gambar diam** dengan Cardboard CLI. Ini bahan mentah: Gilfoyle (CTO) nanti menempelkan rekaman UI asli aplikasi ke layar ponsel yang hijau, jadi gambarnya polos tanpa teks atau UI. Video dari gambar ini (tahap 2) baru dibuat setelah Gilfoyle dan founder menyetujui kedua still.

## Bahan

- Folder kerja: `~/biz/sayfie/design/onboarding-video/cardboard/tim/2-practise/`
- Referensi Tim: `00-tim-front.png` (wajah, baju, ruangan) dan `00-tim-room-from-behind.jpg` (ruangan dari belakang).
- Cardboard CLI (tidak ada di PATH): `/Applications/Cardboard.app/Contents/Resources/cli/bin/cardboard`
- Dokumentasi: `~/.claude/skills/cardboard/SKILL.md`, `commands/generate.md`, `commands/media.md`, `commands/download.md`

## Langkah

1. Buat project Cardboard baru di folder kerja (nama: `practise-tim`), aspect 9:16.
2. Cek `cardboard generate models`. Pakai model gambar yang menjaga subjek dari referensi (`--model nano-banana-2.1`), aspect 9:16, dengan kedua referensi sebagai `--image` (wajah dulu, lalu ruangan).
3. Generate **satu kali per still**, prompt persis di bawah.
4. Salin hasilnya dari bundle tanpa re-encode ke `s1-over-shoulder-green.png` dan `s2-side-talking.png`.
5. Laporkan: model, resolusi, kredit, path, dan hasil daftar cek.

## Still 1: over the shoulder, layar hijau

```
Photoreal, the same man as the reference (black glasses, short black hair, plain black t-shirt) in the same warm, dim living room in the evening, lamp light, bookshelf, plants. The camera is just behind his right shoulder and a little above it. On the left third, out of focus: the back and side of his head, his ear and the edge of his glasses. His right arm reaches forward, elbow a little bent, and his right hand holds a plain black iPhone upright about 40 cm in front of his face. The arm is one unbroken body from his shoulder to his hand. The phone is almost flat to the camera and sharp, about half the image's width, a little right of the centre, its top edge about 20% from the top of the image and its bottom edge about 80%. Thin black bezels, no case, no logo. The whole screen is flat solid pure green #00FF00, edge to edge, evenly lit, with no reflection, glare, icons, text or interface. His thumb rests on the phone's side edge and does not cover the screen.
```

## Still 2: dari samping, bicara sendiri

```
Photoreal, the same man as the reference (black glasses, short black hair, plain black t-shirt) in the same warm, dim living room in the evening, lamp light, bookshelf, plants. The camera sees him from his left side and a little in front, three-quarter profile, head and shoulders in the middle of the image, eyes at about 45% from the top. He has lowered his phone to his chest in his right hand; its screen faces him and is not visible. He is quietly saying a sentence to himself, mouth a little open mid-word, relaxed and focused, alone in the room. No other person, no text.
```

## Daftar cek (semua harus lolos)

- Wajah, kacamata, rambut dan kaos sama dengan `00-tim-front.png`.
- Still 1: layar ponsel hijau rata dari tepi ke tepi, tanpa pantulan atau UI. Lengan, tangan dan ponsel tersambung sebagai satu tubuh. Lebar ponsel sekitar 50% gambar, dan seluruh ponsel ada di antara 15% dan 85% tinggi gambar.
- Still 2: wajah 3/4 dari kiri, layar ponsel tidak terlihat, dan kepala serta bahu ada di tengah.
- Tidak ada teks, logo, tangan tambahan atau orang lain.

## Larangan

- **Jangan `cardboard export`** (free tier: watermark dan jatahnya hanya 3).
- Generate hanya sekali per still. Kalau gagal di daftar cek, laporkan apa yang gagal dan usulan perubahan prompt. Jangan generate ulang tanpa izin founder.
- Jangan membaca `account.json` atau file login Cardboard mana pun.
- Bekerja hanya di dalam `~/biz/sayfie`. Di `2-practise/` hanya tambah dua PNG di atas dan project Cardboard-nya.

## Revisi 1 (2026-12-19): still 1 ulang, lebih dekat

Hasil pertama `s1-over-shoulder-green.png` gagal di satu poin: ponselnya hanya sekitar 16% lebar gambar (123 dari 768 px), padahal yang diminta 50%. Di halaman onboarding videonya hanya sekitar 374 pt lebarnya, jadi aplikasi di layar sekecil itu tidak terbaca. Layar hijau, lengan dan wajahnya sudah benar. Still 2 lolos dan tidak diubah.

Generate still 1 **sekali lagi** di project `practise-tim`, model dan referensi sama (`00-tim-front.png`, lalu `00-tim-room-from-behind.jpg`), aspect 9:16, prompt persis:

```
Photoreal close-up, the same man as the reference (black glasses, short black hair, plain black t-shirt) in the same warm, dim living room in the evening. The camera sits right beside his right ear, almost at his eye position, looking past his head at the phone in his right hand, about 30 cm away, so the phone looks large. The phone fills the middle of the image: its width is half of the image's width and its height is about 60% of the image's height, its top edge about 20% from the top of the image. At the left edge, soft and out of focus, only the side of his head: hair, ear and the arm of his glasses. His right hand and wrist hold the phone from below at the bottom right, one body with his arm. The room behind is very blurred, warm lamp light. A plain black iPhone with thin black bezels, no case, no logo, almost flat to the camera and sharp. The whole screen is flat solid pure green #00FF00, edge to edge, evenly lit, with no reflection, glare, icons, text or interface. His thumb rests on the phone's side edge and does not cover the screen.
```

Simpan sebagai `s1-over-shoulder-green-v2.png` tanpa re-encode (yang lama jangan dihapus). Ukur lebar layar hijau dalam piksel dan laporkan sebagai persen dari lebar gambar. Larangan di atas tetap berlaku.
