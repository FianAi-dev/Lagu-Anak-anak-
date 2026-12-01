# Kupu-Kupu Menari Pagi Ini - Proyek Video Remotion (16:9 & 9:16)

Proyek Remotion ini mendukung **dua rasio sekaligus**:
- `KupuKupuMenari16x9` (`1920x1080`, YouTube / layar lebar)
- `KupuKupuMenari9x16` (`1080x1920`, TikTok / Reels / Shorts)

## Cara Render Lewat GitHub Actions (Bisa dari HP Android)

1. Ekstrak file ZIP ini.
2. Buat repositori baru di GitHub, lalu unggah seluruh isi folder `kupu-kupu-menari-remotion/` ke repositori tersebut (pastikan folder `.github/workflows/render.yml` ikut terunggah).
3. Buka repositori di browser/aplikasi GitHub -> tab **Actions** -> pilih workflow **Render Video Remotion**.
4. Klik **Run workflow**, pilih rasio (`both`, `16x9`, atau `9x16`), lalu tunggu hingga proses selesai.
5. Unduh file MP4 hasilnya di bagian **Artifacts** (`kupu-kupu-menari-videos`).

## Cara Menjalankan Lokal di PC/Laptop (Node.js)

```bash
npm install
npm run dev        # Pratinjau di Remotion Studio
node render.mjs    # Render 16:9 dan 9:16 sekaligus ke folder out/
```
