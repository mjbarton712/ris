'use strict';

const sharp = require('sharp');
const toIco = require('to-ico');
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '../images/ris-logo.png');
const OUT = path.join(__dirname, '../favicons');

const sizes = [
  { name: 'favicon-16x16.png',          size: 16  },
  { name: 'favicon-32x32.png',          size: 32  },
  { name: 'favicon-48x48.png',          size: 48  },
  { name: 'apple-touch-icon.png',       size: 180 },
  { name: 'android-chrome-192x192.png', size: 192 },
  { name: 'android-chrome-512x512.png', size: 512 },
];

async function main() {
  // Generate all PNG sizes
  for (const { name, size } of sizes) {
    await sharp(SRC)
      .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(OUT, name));
    console.log(`  ✓ ${name}`);
  }

  // Build favicon.ico from 16, 32 and 48px PNGs
  const icoBuffers = await Promise.all(
    [16, 32, 48].map(s =>
      sharp(SRC)
        .resize(s, s, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toBuffer()
    )
  );
  const ico = await toIco(icoBuffers);
  fs.writeFileSync(path.join(OUT, 'favicon.ico'), ico);
  console.log('  ✓ favicon.ico');

  // Write site.webmanifest
  const manifest = {
    name: 'Retail Inventory Services',
    short_name: 'RIS',
    icons: [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    theme_color: '#ffffff',
    background_color: '#ffffff',
    display: 'standalone',
  };
  fs.writeFileSync(path.join(OUT, 'site.webmanifest'), JSON.stringify(manifest, null, 2));
  console.log('  ✓ site.webmanifest');

  console.log('\nFavicon set generated successfully.');
}

main().catch(err => { console.error(err); process.exit(1); });
