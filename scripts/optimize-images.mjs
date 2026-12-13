// Copie et convertit les images sources en WebP optimisé (largeur max 1600 px)
// dans public/images/<projet>/. Les fichiers originaux ne sont jamais modifiés.
// Usage : npm run images
import { readdir, mkdir, copyFile, rm } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'public', 'images');
const MAX_WIDTH = 1600;

// dossier source -> nom de projet (slug)
const PROJECTS = {
  agriPilot: 'agripilot',
  saffraFlix_photo: 'saffraflix',
  Block_Chain: 'certifchain',
};

const isImage = (f) => /\.(png|jpe?g|webp)$/i.test(f);

async function convert(src, dest, width = MAX_WIDTH) {
  const info = await sharp(src)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80, effort: 6 })
    .toFile(dest);
  return info;
}

for (const [dir, slug] of Object.entries(PROJECTS)) {
  const srcDir = path.join(ROOT, dir);
  const outDir = path.join(OUT, slug);
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  // Tri alphabétique = ordre chronologique (noms horodatés)
  const files = (await readdir(srcDir)).filter(isImage).sort();
  let i = 1;
  for (const f of files) {
    const dest = path.join(outDir, `${slug}-${i}.webp`);
    const info = await convert(path.join(srcDir, f), dest);
    console.log(`${dir}/${f} -> images/${slug}/${slug}-${i}.webp (${info.width}x${info.height}, ${Math.round(info.size / 1024)} Ko)`);
    i++;
  }
}

// Photo de profil : le fichier source contient déjà un disque de 320x320 px
// posé à (67, 20) sur fond sombre ; on recadre ce carré pour que l'arrondi CSS tombe pile dessus.
const photo = path.join(ROOT, 'photo_personel.png');
const crop = { left: 68, top: 21, width: 318, height: 318 };
await sharp(photo).extract(crop).webp({ quality: 88 }).toFile(path.join(OUT, 'yassine-belabed.webp'));
// Aperçu Open Graph (LinkedIn, etc.) : JPEG 1200x630
const square = await sharp(photo).extract(crop).resize(520, 520).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#1b1f23' } })
  .composite([{ input: square, gravity: 'center' }])
  .jpeg({ quality: 85 })
  .toFile(path.join(OUT, 'og-image.jpg'));
await sharp(photo).extract(crop).resize(180, 180).png().toFile(path.join(ROOT, 'public', 'apple-touch-icon.png'));
console.log('photo_personel.png -> images/yassine-belabed.webp, images/og-image.jpg, apple-touch-icon.png');

// CV
await copyFile(path.join(ROOT, 'cv2 (10).pdf'), path.join(ROOT, 'public', 'CV_Yassine_Belabed.pdf'));
console.log('cv2 (10).pdf -> public/CV_Yassine_Belabed.pdf');
