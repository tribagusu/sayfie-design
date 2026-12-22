Brief untuk Codex: generate satu still Tim untuk video onboarding Share (Sayfie), tahap 1 dari 2.

## Tugas

Buat **satu gambar diam** dengan Cardboard CLI. Ini bahan mentah: Gilfoyle (CTO) nanti menempelkan rekaman UI asli aplikasi ke layar ponsel yang hijau, jadi gambarnya polos tanpa teks atau UI. Videonya (tahap 2) baru dibuat setelah Gilfoyle dan founder menyetujui still ini.

## Bahan

- Folder kerja: `~/biz/sayfie/design/onboarding-video/cardboard/tim/3-share/`
- Referensi Tim: `00-tim-front.png` (wajah, baju, ruangan) dan `00-tim-room-from-behind.jpg` (ruangan dari belakang).
- Cardboard CLI (tidak ada di PATH): `/Applications/Cardboard.app/Contents/Resources/cli/bin/cardboard`
- Dokumentasi: `~/.claude/skills/cardboard/SKILL.md`, `commands/generate.md`, `commands/media.md`, `commands/download.md`

## Langkah

1. Buat project Cardboard baru di folder kerja (nama: `share-tim`), aspect 9:16.
2. Pakai model gambar yang sama dengan Practise (`--model nano-banana-2.1`), aspect 9:16, dengan kedua referensi sebagai `--image` (wajah dulu, lalu ruangan).
3. Generate **satu kali**, prompt persis di bawah.
4. Salin hasilnya dari bundle tanpa re-encode ke `s1-left-shoulder-green.png`.
5. Ukur lebar layar hijau dalam piksel dan laporkan sebagai persen dari lebar gambar.
6. Laporkan: model, resolusi, kredit, path, dan hasil daftar cek.

## Prompt

```
Photoreal close-up, the same man as the reference (black glasses, short black hair, plain black t-shirt) sitting on a sofa in the same warm, dim living room in the evening. The camera sits right beside his left ear, almost at his eye position, looking past his head down at the phone he holds in his right hand in front of his chest, about 35 cm away, so the phone looks large. The phone fills the middle of the image: its width is half of the image's width and its height is about 55% of the image's height, its top edge about 22% from the top of the image, tilted back a little but almost flat to the camera. At the right edge, soft and out of focus, only the side of his head: hair, ear and the arm of his glasses. His right hand holds the phone from the right side and below, one body with his arm; his right thumb rests on the phone's right edge near the middle, ready to tap, and does not cover the screen. The room behind is very blurred, warm lamp light. A plain black iPhone with thin black bezels, no case, no logo, sharp. The whole screen is flat solid pure green #00FF00, edge to edge, evenly lit, with no reflection, glare, icons, text or interface.
```

## Daftar cek (semua harus lolos)

- Wajah (yang terlihat), kacamata, rambut dan kaos sama dengan `00-tim-front.png`.
- Kamera di sisi **kiri** kepalanya: kepala yang kabur ada di tepi **kanan** gambar (Practise di tepi kiri; ini sengaja dibalik).
- Layar ponsel hijau rata dari tepi ke tepi, tanpa pantulan atau UI, dan tidak tertutup jempol.
- Lebar layar hijau **minimal 40%** lebar gambar. Seluruh ponsel ada di antara 15% dan 85% tinggi gambar.
- Tangan, jempol dan lengan tersambung sebagai satu tubuh, lima jari wajar, tidak ada tangan tambahan.
- Tidak ada teks, logo atau orang lain.

## Larangan

- **Jangan `cardboard export`** (free tier: watermark dan jatahnya hanya 3).
- Generate hanya sekali. Kalau gagal di daftar cek, laporkan apa yang gagal dan usulan perubahan prompt. Jangan generate ulang tanpa izin founder.
- Jangan membaca `account.json` atau file login Cardboard mana pun.
- Bekerja hanya di dalam `~/biz/sayfie`. Di `3-share/` hanya tambah PNG di atas dan project Cardboard-nya.
