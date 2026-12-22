Brief untuk Codex: generate dua klip video Tim dari still yang sudah disetujui, untuk video onboarding Practise (Sayfie), tahap 2 dari 2.

## Tugas

Buat **dua klip image-to-video** di project Cardboard `practise-tim` yang sudah ada (folder `~/biz/sayfie/design/onboarding-video/cardboard/tim/2-practise/`). Klip ini bahan mentah: Gilfoyle (CTO) menempelkan rekaman UI asli aplikasi ke layar hijau ponsel dan memotong klipnya sendiri, jadi klipnya polos tanpa teks atau efek.

CLI: `/Applications/Cardboard.app/Contents/Resources/cli/bin/cardboard`. Dokumentasi: `~/.claude/skills/cardboard/SKILL.md` dan `commands/generate.md`.

## Klip 1: balik bahu, layar hijau, 6 detik

`--image s1-over-shoulder-green-v2.png --quality best --duration 6 --aspect 9:16` (cek `cardboard generate models` bahwa model yang terpilih menerima 6 detik; kalau tidak, pakai durasi terdekat di atasnya dan laporkan). Prompt persis:

```
Locked-off camera, one continuous shot, exactly this framing for the whole clip: no zoom, no pan, no camera shake, no cut. He holds the phone steady in his right hand, almost still, with only tiny natural hand movement. The phone stays upright and flat to the camera, and its whole screen stays flat solid pure green #00FF00, evenly lit, with no reflection, glare, icons, text or interface for the whole clip. His thumb stays on the phone's side edge and never touches the screen. The side of his head at the left edge tips a little toward the phone as he listens. Same hand, phone, glasses and warm lamp-lit room as the first frame.
```

Negative (kalau diterima): `cut, zoom, camera movement, screen content, text, interface, icons, reflection on screen, glare, thumb on screen, second hand, changing phone, phone rotating, flicker`

Simpan sebagai `t1-over-shoulder-green.mp4`.

## Klip 2: dari samping, bicara sendiri, 3 detik

`--image s2-side-talking.png --quality best --duration 3 --aspect 9:16`. Prompt persis:

```
Locked-off camera, one continuous shot, exactly this framing: no zoom, no pan, no cut. He quietly says one sentence to himself, his mouth moving with the words, relaxed and focused, then gives a small nod. The phone stays at his chest in his right hand, its screen facing him and not visible. Same face, glasses, hair, black t-shirt and warm lamp-lit room as the first frame.
```

Negative (kalau diterima): `cut, zoom, camera movement, text, captions, another person, changing face, changing glasses, distorted mouth, phone screen visible, flicker`

Simpan sebagai `t2-side-talking.mp4`.

## Langkah

1. Generate klip 1 dan klip 2, masing-masing **sekali**.
2. Salin mp4 hasilnya dari bundle ke nama di atas, tanpa re-encode.
3. Cek frame setiap 0,5 detik: tidak ada cut atau zoom. Klip 1 layarnya hijau rata di setiap frame, dan ponselnya tidak berputar atau berubah bentuk. Klip 2 mulutnya bergerak dan wajahnya tetap Tim.
4. Laporkan: model, durasi, resolusi, kredit, path, dan hasil cek.

## Larangan

- **Jangan `cardboard export`** (free tier: watermark dan jatahnya hanya 3).
- Jangan generate ulang tanpa izin founder. Kalau gagal cek, laporkan apa yang gagal dan usulan perubahan prompt.
- Jangan membaca `account.json` atau file login Cardboard mana pun.
- Bekerja hanya di dalam `~/biz/sayfie`. Di `2-practise/` hanya tambah dua mp4 di atas.
