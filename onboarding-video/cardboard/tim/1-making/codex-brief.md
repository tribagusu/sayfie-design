Brief untuk Codex: generate satu klip Tim bicara ke kamera depan, untuk video onboarding Making (Sayfie).

## Tugas

Buat **satu klip video** Tim yang bicara ke kamera depan ponsel, dengan Cardboard CLI. Klip ini hanya bahan mentah: Gilfoyle (CTO) nanti menempelkannya di bawah UI asli aplikasi (layar Record dan halaman Edit), jadi klipnya harus polos, tanpa teks, UI atau efek apa pun.

## Bahan

- Folder kerja: `~/biz/sayfie/design/onboarding-video/cardboard/tim/1-making/`
- Frame pertama: `00-tim-front.png` (768x1376, Tim di ruang tamu, menatap kamera).
- Cardboard CLI (tidak ada di PATH): `/Applications/Cardboard.app/Contents/Resources/cli/bin/cardboard`
- Dokumentasi CLI: `~/.claude/skills/cardboard/SKILL.md`, `commands/generate.md`, `commands/media.md`, `commands/download.md`

## Langkah

1. Buat project Cardboard baru di folder kerja di atas (nama: `making-tim`), aspect 9:16.
2. Jalankan `cardboard generate models` dan pilih model **image-to-video** yang setia pada still (menurut `generate.md`: `--quality best` dengan `--image` jatuh ke Kling 3 Pro). Durasi 7 detik, aspect 9:16, resolusi tertinggi yang ditawarkan model itu, tanpa audio.
3. Generate dengan `--image 00-tim-front.png`, prompt dan negative prompt di bawah (persis, dalam bahasa Inggris).
4. Ambil file mp4 hasil generate langsung dari bundle project (lihat `cardboard media ls` dan `commands/download.md`), lalu salin ke `1-making/t1-tim-talking.mp4`. Jangan re-encode.
5. Cek frame di detik 0.5, 3.0 dan 5.0 (`cardboard look` atau ffmpeg) terhadap daftar cek di bawah.
6. Laporkan ke founder: model, durasi, resolusi, kredit yang terpakai, path file, dan hasil daftar cek.

## Prompt

```
Locked-off front camera, exactly this framing for the whole clip: no zoom, no pan, no camera shake, no cut. Tim is recording a short selfie video on his phone and talks calmly to the camera, his eyes on the lens.
0-2.5 s: he talks in a relaxed, friendly way, small natural head movements, his mouth moving with his words.
2.5-4 s: he stops talking, glances to the side, off camera, with a small thoughtful smile, as if finding his next words.
4-6 s: he looks back into the lens and goes on talking.
6-7 s: he finishes his sentence, smiles and gives a small nod.
Same face, glasses, hair, black t-shirt, room and warm lamp light as the first frame for the whole clip. His hands stay out of the frame.
```

Negative prompt (kalau model menerimanya):

```
camera movement, zoom, cut, text, captions, subtitles, watermark, logo, phone in frame, hands in frame, another person, changing face, changing glasses, distorted mouth, flicker
```

## Daftar cek (semua harus lolos)

- Framing sama persis dengan `00-tim-front.png` sepanjang klip: mata Tim tetap di sekitar 47% dari atas, kamera tidak bergerak.
- Wajah, kacamata dan kaos tetap sama; tidak ada morphing.
- Mulut bergerak seperti bicara di 0-2.5 dan 4-6 detik, diam di 2.5-4 detik saat dia melirik ke samping.
- Tidak ada teks, logo, tangan, ponsel atau orang lain di frame.

## Larangan

- **Jangan `cardboard export`.** Akun di Mac ini free tier: setiap export membawa watermark "Made with Cardboard" dan jatahnya hanya 3. Gilfoyle merender video akhirnya sendiri.
- Jangan generate ulang tanpa izin founder (setiap run memakai kredit). Kalau hasilnya gagal di daftar cek, laporkan dulu apa yang gagal dan usulan perubahan prompt.
- Jangan membaca `account.json` atau file login Cardboard mana pun.
- Bekerja hanya di dalam `~/biz/sayfie`. Jangan ubah file lain di folder `1-making/` selain menambah `t1-tim-talking.mp4` dan project Cardboard.
