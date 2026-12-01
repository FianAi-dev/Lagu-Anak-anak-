export interface LyricLine {
  startSec: number;
  endSec: number;
  text: string;
  section: 'intro' | 'chorus' | 'verse' | 'break' | 'outro';
}

export const LYRICS: LyricLine[] = [
  // [[A0]] Intro (0 - 16s)
  {startSec: 1.5, endSec: 8.5, text: 'Ayo kita bermain di taman', section: 'intro'},
  {startSec: 8.5, endSec: 15.5, text: 'Matahari bersinar terang', section: 'intro'},

  // [[B1]] Chorus 1 (16 - 32s)
  {startSec: 16.0, endSec: 20.0, text: 'Lihat matahari bersinar', section: 'chorus'},
  {startSec: 20.0, endSec: 24.0, text: 'Hati kita jadi senang', section: 'chorus'},
  {startSec: 24.0, endSec: 28.0, text: 'Bunga-bunga mulai mekar', section: 'chorus'},
  {startSec: 28.0, endSec: 32.0, text: 'Warna-warni riang tenang', section: 'chorus'},

  // [[C2]] Verse 1 (32 - 48s)
  {startSec: 32.0, endSec: 36.0, text: 'Ada bunga merah di sana', section: 'verse'},
  {startSec: 36.0, endSec: 40.0, text: 'Sangat indah dipandang mata', section: 'verse'},
  {startSec: 40.0, endSec: 44.0, text: 'Kupu-kupu terbang gembira', section: 'verse'},
  {startSec: 44.0, endSec: 48.0, text: 'Menari-nari bersama-sama', section: 'verse'},

  // [[B3]] Chorus 2 (48 - 64s)
  {startSec: 48.0, endSec: 52.0, text: 'Lihat matahari bersinar', section: 'chorus'},
  {startSec: 52.0, endSec: 56.0, text: 'Hati kita jadi senang', section: 'chorus'},
  {startSec: 56.0, endSec: 60.0, text: 'Bunga-bunga mulai mekar', section: 'chorus'},
  {startSec: 60.0, endSec: 64.0, text: 'Warna-warni riang tenang', section: 'chorus'},

  // [[C4]] Verse 2 (64 - 80s)
  {startSec: 64.0, endSec: 68.0, text: 'Ada bunga kuning di sini', section: 'verse'},
  {startSec: 68.0, endSec: 72.0, text: 'Sangat cantik bagai mentari', section: 'verse'},
  {startSec: 72.0, endSec: 76.0, text: 'Burung kecil bernyanyi lagi', section: 'verse'},
  {startSec: 76.0, endSec: 80.0, text: 'Menyambut pagi indah ini', section: 'verse'},

  // [[D5]] Instrumental Dance Break (80 - 96s)
  {startSec: 80.0, endSec: 96.0, text: 'Ayo menari bersama kupu-kupu!', section: 'break'},

  // [[B6]] Final Chorus (96 - 112s)
  {startSec: 96.0, endSec: 100.0, text: 'Lihat matahari bersinar', section: 'chorus'},
  {startSec: 100.0, endSec: 104.0, text: 'Hati kita jadi senang', section: 'chorus'},
  {startSec: 104.0, endSec: 108.0, text: 'Bunga-bunga mulai mekar', section: 'chorus'},
  {startSec: 108.0, endSec: 112.0, text: 'Warna-warni riang tenang', section: 'chorus'},

  // [[E7]] Outro (112 - 127s)
  {startSec: 112.0, endSec: 119.5, text: 'Sampai jumpa teman-teman', section: 'outro'},
  {startSec: 119.5, endSec: 127.0, text: 'Esok kita main lagi!', section: 'outro'},
];
