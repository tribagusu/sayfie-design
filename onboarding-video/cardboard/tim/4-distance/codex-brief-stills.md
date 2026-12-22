Brief untuk Codex: generate tiga still Tim untuk video tips Distance (Sayfie), tahap 1 dari 2.

## Tugas

Buat **tiga gambar diam** dengan Cardboard CLI. Ini bahan mentah: Gilfoyle (CTO) nanti memotong klipnya, menempelkan tanda silang dan centang, dan memotong framenya menjadi 4:3. Jadi gambarnya polos, tanpa teks, tanda atau UI. Video dari gambar ini (tahap 2) baru dibuat setelah Gilfoyle dan founder menyetujui ketiga still.

Videonya menjelaskan satu tips: "Hold your phone with your arm straight". Kalau ponsel terlalu dekat, kamera hanya melihat wajah dan matanya turun untuk membaca. Kalau lengannya lurus, dia melihat lensa dan bicara dengan wajar.

## Bahan

- Folder kerja: `~/biz/sayfie/design/onboarding-video/cardboard/tim/4-distance/`
- Referensi Tim: `00-tim-front.png` (wajah, baju, ruangan) dan `00-tim-room-from-behind.jpg` (ruangan dari belakang).
- Cardboard CLI (tidak ada di PATH): `/Applications/Cardboard.app/Contents/Resources/cli/bin/cardboard`
- Dokumentasi: `~/.claude/skills/cardboard/SKILL.md`, `commands/generate.md`, `commands/media.md`, `commands/download.md`

## Langkah

1. Buat project Cardboard baru di folder kerja (nama: `distance-tim`), aspect 16:9.
2. Pakai `--model nano-banana-2.1`, aspect 16:9 (videonya nanti dipotong menjadi 4:3 di tengah, jadi semua yang penting ada di 75% lebar bagian tengah).
3. Generate **satu kali per still**, dengan prompt persis di bawah, dalam urutan ini:
   1. Still 1 dengan kedua referensi sebagai `--image` (wajah dulu, lalu ruangan).
   2. Still 2 dengan **still 1 sebagai satu-satunya `--image`**, supaya framing, ruangan dan cahayanya sama.
   3. Still 3 dengan kedua referensi.
4. Salin hasilnya dari bundle tanpa re-encode ke `d1-side-close.png`, `d2-side-straight.png` dan `d3-front-close.png`.
5. Laporkan: model, resolusi, kredit per still, path, dan hasil daftar cek.

## Still 1: dari samping, ponsel terlalu dekat

```
Photoreal, the same man as the reference (black glasses, short black hair, plain black t-shirt) in the same warm, dim living room in the evening, lamp light, bookshelf, plants, a framed print. The camera sees him exactly from his left side, at his eye height, a medium shot from the waist up, and he faces the right side of the image. His head is a little left of the centre, his eyes at about 40% from the top of the image. He holds a plain black iPhone in his left hand very close to his face, about 25 cm away, at eye height, upright, the front camera and screen toward his face; the back of the phone faces the right side of the image and the screen is not visible. His elbow is bent sharply and tucked in near his chest. He looks down at the phone's screen. The whole arm is one unbroken body from the shoulder to the hand. Nothing in the top left corner of the image except the room's wall. No text.
```

## Still 2: sama persis, lengan lurus

```
The same photo, the same camera, framing, man, room and light. Change only his left arm and the phone: his arm is now stretched out straight in front of him toward the right side of the image, the elbow straight, the phone at his eye height about 60 cm from his face, upright, its screen toward him and not visible. He looks at the top of the phone, where the camera is, with a calm, friendly face, about to speak. The phone stays inside the image with room around it. Everything else stays exactly as it is.
```

## Still 3: dari depan, apa yang dilihat kamera kalau terlalu dekat

```
Photoreal, the same man as the reference (black glasses, short black hair, plain black t-shirt) in the same warm, dim living room in the evening, lamp light and bookshelf blurred behind him. This is what his phone's front camera sees when he holds it only 25 cm from his face: a slightly wide-angle selfie view from a little below his face. His face fills the middle of the image: the top of his head and his chin are just cut off by the top and bottom edges. He is not looking at the lens: his eyes are lowered, reading text on the screen just below the camera, and his eyelids are half lowered. His mouth is closed or a little open. No hands or phone in the image. No text.
```

## Daftar cek (semua harus lolos)

- Wajah, kacamata, rambut dan kaos sama dengan `00-tim-front.png`.
- Still 1: tampak samping kiri, menghadap ke kanan gambar. Ponsel sekitar satu jengkal dari wajah, siku menekuk, dan layar ponsel tidak terlihat.
- Still 2: framing, ruangan dan posisi kepala sama dengan still 1 (bandingkan keduanya berdampingan). Lengan benar-benar lurus, ponsel setinggi mata dan masih di dalam gambar, tidak di 12,5% tepi kiri atau kanan.
- Still 3: wajah memenuhi gambar dari ujung kepala sampai dagu, dan matanya jelas melihat ke bawah, bukan ke lensa.
- Pojok kiri atas setiap still hanya berisi dinding ruangan, karena Gilfoyle menaruh tanda di sana.
- Tidak ada teks, logo, tangan tambahan atau orang lain.

## Larangan

- **Jangan `cardboard export`** (free tier: watermark dan jatahnya hanya 3).
- **Hanya kredit Cardboard.** Jangan memakai penyedia berbayar lain (fal, Replicate, API apa pun) tanpa APPROVAL NEEDED dari founder.
- Generate hanya sekali per still. Kalau gagal di daftar cek, laporkan apa yang gagal dan usulan perubahan prompt. Jangan generate ulang tanpa izin founder.
- Jangan membaca `account.json` atau file login Cardboard mana pun.
- Bekerja hanya di dalam `~/biz/sayfie`. Di `4-distance/` hanya tambah tiga PNG di atas dan project Cardboard-nya. `prompt.txt`, `d-mark-*.png` dan file referensi jangan diubah.
