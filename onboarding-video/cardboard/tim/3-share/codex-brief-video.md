Brief untuk Codex: generate satu klip video Tim dari still yang sudah disetujui, untuk video onboarding Share (Sayfie), tahap 2 dari 2.

## Tugas

Buat **satu klip image-to-video** di project Cardboard `share-tim` yang sudah ada (folder `~/biz/sayfie/design/onboarding-video/cardboard/tim/3-share/`). Klip ini bahan mentah: Gilfoyle (CTO) menempelkan rekaman UI asli aplikasi ke layar hijau ponsel dan mencocokkan waktu UI-nya dengan tap jempol di klip, jadi klipnya polos tanpa teks atau efek.

CLI: `/Applications/Cardboard.app/Contents/Resources/cli/bin/cardboard`. Dokumentasi: `~/.claude/skills/cardboard/SKILL.md` dan `commands/generate.md`.

## Klip: bahu kiri, layar hijau, jempol tap, 8 detik

`--image s1-left-shoulder-green.png --quality best --duration 8 --aspect 9:16`. Cek dulu dengan `cardboard generate models` bahwa model yang terpilih (Kling 3 Pro, sama seperti Practise) menerima 8 detik. Kalau tidak, pakai durasi terdekat di atasnya dan laporkan. Prompt persis:

```
Locked-off camera, one continuous shot, exactly this framing for the whole clip: no zoom, no pan, no camera shake, no cut. He holds the phone steady in his right hand and looks at it; the phone stays upright, almost still, and does not move when he taps. Its whole screen stays flat solid pure green #00FF00, evenly lit, with no reflection, glare, icons, text or interface for the whole clip.
0-2.5 s: his thumb rests on the phone's right edge.
2.5 s: his thumb moves up and taps once near the top right corner of the screen, then goes back to the edge.
3.5 s: his thumb taps once in the lower half of the screen, then goes back to the edge.
5.5 s and 6.5 s: two more single taps in the lower middle of the screen, back to the edge after each.
Between taps the thumb rests on the edge. One thumb, five fingers, the same hand, phone, glasses and warm lamp-lit room as the first frame.
```

Negative (kalau diterima): `cut, zoom, camera movement, screen content, text, interface, icons, reflection on screen, glare, second hand, extra fingers, bent thumb, changing phone, phone rotating, phone moving, flicker`

Simpan sebagai `t1-left-shoulder-green.mp4`.

## Langkah

1. Generate klip ini **sekali**.
2. Salin mp4 hasilnya dari bundle ke nama di atas, tanpa re-encode.
3. Cek frame setiap 0,5 detik:
   - tidak ada cut atau zoom;
   - layarnya hijau rata di setiap frame (kecuali di bawah jempol saat tap);
   - ponselnya tidak berputar atau berubah bentuk;
   - jempolnya tetap satu dan utuh.
4. Catat di detik berapa saja jempol menyentuh layar (perkiraan 0,1 detik), walaupun tidak tepat di waktu yang diminta.
5. Laporkan: model, durasi, resolusi, kredit, path, hasil cek, dan waktu tap.

## Larangan

- **Jangan `cardboard export`** (free tier: watermark dan jatahnya hanya 3).
- Jangan generate ulang tanpa izin founder. Kalau gagal cek, laporkan apa yang gagal dan usulan perubahan prompt. Tap yang meleset waktunya **bukan** kegagalan: waktunya akan dicocokkan Gilfoyle.
- Jangan membaca `account.json` atau file login Cardboard mana pun.
- Bekerja hanya di dalam `~/biz/sayfie`. Di `3-share/` hanya tambah mp4 di atas.
