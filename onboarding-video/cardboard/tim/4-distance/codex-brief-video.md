Brief untuk Codex: generate dua klip video Tim dari still yang sudah disetujui, untuk video tips Distance (Sayfie), tahap 2 dari 2.

## Tugas

Buat **dua klip image-to-video** di project Cardboard `distance-tim` yang sudah ada (folder `~/biz/sayfie/design/onboarding-video/cardboard/tim/4-distance/`). Klip ini bahan mentah: Gilfoyle (CTO) memotong klipnya, menempelkan tanda silang dan centang, dan memotong framenya menjadi 4:3. Jadi klipnya polos, tanpa teks, tanda atau efek.

CLI: `/Applications/Cardboard.app/Contents/Resources/cli/bin/cardboard`. Dokumentasi: `~/.claude/skills/cardboard/SKILL.md` dan `commands/generate.md`.

Catatan: ketiga still bernama `.png` tetapi isinya JPEG (disalin apa adanya dari bundle). Kalau CLI menolaknya, salin ke `.jpg` di `distance-tim.cardboard/.scratch/` dan pakai salinan itu. Jangan ubah file aslinya.

## Klip 1: dari samping, lengan dari menekuk ke lurus, 5 detik

`--image d1-side-close.png --end-image d2-side-straight.png --quality best --duration 5 --aspect 16:9`. Cek dulu dengan `cardboard generate models` bahwa model yang terpilih (Kling 3 Pro, sama seperti Practise dan Share) menerima `--end-image` dan 5 detik. Kalau tidak, laporkan dan jangan generate. Prompt persis:

```
Locked-off camera, one continuous shot, exactly this framing for the whole clip: no zoom, no pan, no camera shake, no cut. The same man, room and lamp light as the first frame.
0-1.5 s: he holds the phone close to his face in his left hand, elbow bent, looking at the phone's screen, almost still, only a small breathing movement.
1.5-3 s: his left arm moves smoothly forward toward the right side of the image until it is completely straight, the phone at his eye height, easing in and easing out. The phone stays upright, its screen toward him and never visible.
3-5 s: his arm stays straight and still. He looks at the top of the phone, where the camera is, with a small friendly smile, and starts to speak; his mouth moves a little.
One arm, one hand with five fingers, the same phone for the whole clip. His head does not move toward the phone.
```

Negative (kalau diterima): `cut, zoom, camera movement, text, captions, second arm, extra fingers, bent arm at the end, phone screen visible, changing phone, changing face, changing glasses, another person, flicker`

Simpan sebagai `t1-side-arm.mp4`.

## Klip 2: dari depan, terlalu dekat, mata membaca, 3 detik

`--image d3-front-close.png --quality best --duration 3 --aspect 16:9`. Prompt persis:

```
Locked-off camera, one continuous shot, exactly this framing: no zoom, no pan, no cut. This is what his phone's front camera sees from 25 cm away. His eyes stay lowered, reading text on the screen just below the camera; once, at about 1 s, they glance up to the lens for a moment and drop back down to read. His lips move a little as he reads quietly to himself. His head stays almost still. No hands or phone in the image. Same face, glasses, hair, black t-shirt and warm lamp-lit room as the first frame.
```

Negative (kalau diterima): `cut, zoom, camera movement, text, captions, hands, phone, another person, changing face, changing glasses, distorted mouth, distorted eyes, flicker`

Simpan sebagai `t2-front-close.mp4`.

## Langkah

1. Generate klip 1 dan klip 2, masing-masing **sekali**.
2. Salin mp4 hasilnya dari bundle ke nama di atas, tanpa re-encode.
3. Cek frame setiap 0,5 detik:
   - tidak ada cut atau zoom, dan ruangan tidak bergeser;
   - klip 1: lengannya benar-benar lurus di detik 3 dan tetap lurus sampai akhir, ponsel tetap tegak dan layarnya tidak terlihat, tangan dan jarinya utuh;
   - klip 2: matanya turun membaca hampir sepanjang klip, wajah dan kacamatanya tetap Tim.
4. Catat di detik berapa lengan mulai bergerak dan di detik berapa lengan lurus (perkiraan 0,1 detik), walaupun tidak tepat di waktu yang diminta.
5. Laporkan: model, durasi, resolusi, fps, kredit per klip, path, hasil cek, dan waktu lengan.

## Larangan

- **Jangan `cardboard export`** (free tier: watermark dan jatahnya hanya 3).
- **Hanya kredit Cardboard.** Jangan memakai penyedia berbayar lain (fal, Replicate, API apa pun) langsung tanpa APPROVAL NEEDED dari founder.
- Jangan generate ulang tanpa izin founder. Kalau gagal cek, laporkan apa yang gagal dan usulan perubahan prompt. Waktu gerak lengan yang meleset **bukan** kegagalan: waktunya akan dicocokkan Gilfoyle.
- Jangan membaca `account.json` atau file login Cardboard mana pun.
- Bekerja hanya di dalam `~/biz/sayfie`. Di `4-distance/` hanya tambah dua mp4 di atas. Still, `prompt.txt`, `d-mark-*.png` dan file referensi jangan diubah.
