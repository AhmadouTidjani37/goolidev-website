// scripts/convert-webp.js
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Dossiers à scanner
const folders = [
  'public',
  'src/assets/images'
];

// Extensions à convertir
const imageExtensions = ['.jpg', '.jpeg', '.png'];

async function convertToWebP(inputPath, outputPath) {
  try {
    await sharp(inputPath)
      .webp({ quality: 80 })
      .toFile(outputPath);
    
    const originalSize = fs.statSync(inputPath).size;
    const webpSize = fs.statSync(outputPath).size;
    console.log(`✅ ${path.basename(inputPath)} → ${path.basename(outputPath)} (${(originalSize/1024).toFixed(1)}KB → ${(webpSize/1024).toFixed(1)}KB)`);
  } catch (error) {
    console.error(`❌ Erreur: ${path.basename(inputPath)}`, error.message);
  }
}

async function scanDirectory(directory) {
  if (!fs.existsSync(directory)) {
    console.log(`⚠️ Dossier inexistant: ${directory}`);
    return;
  }

  const files = fs.readdirSync(directory);
  
  for (const file of files) {
    const filePath = path.join(directory, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      await scanDirectory(filePath);
    } else {
      const ext = path.extname(file).toLowerCase();
      if (imageExtensions.includes(ext)) {
        const webpPath = filePath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
        if (!fs.existsSync(webpPath)) {
          await convertToWebP(filePath, webpPath);
        } else {
          console.log(`⏭️ Déjà existant: ${path.basename(webpPath)}`);
        }
      }
    }
  }
}

async function main() {
  console.log('🖼️ Conversion des images en WebP...\n');
  
  for (const folder of folders) {
    console.log(`📁 Scan: ${folder}`);
    await scanDirectory(folder);
  }
  
  console.log('\n🎉 Conversion terminée !');
}

main().catch(console.error);