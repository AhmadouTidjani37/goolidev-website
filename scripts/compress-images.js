// scripts/compress-images.js (version simplifiée)
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const folders = ['public', 'src/assets/images'];

async function compressImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const stats = fs.statSync(filePath);
  const fileSizeKB = stats.size / 1024;
  
  // Ne compresser que si l'image est > 200KB
  if (fileSizeKB < 200) {
    return;
  }
  
  try {
    let pipeline = sharp(filePath);
    
    if (ext === '.jpg' || ext === '.jpeg') {
      pipeline = pipeline.jpeg({ quality: 70, progressive: true });
    } else if (ext === '.png') {
      pipeline = pipeline.png({ quality: 70, compressionLevel: 9 });
    } else if (ext === '.webp') {
      pipeline = pipeline.webp({ quality: 70 });
    } else {
      return;
    }
    
    const tempPath = filePath + '.tmp';
    await pipeline.toFile(tempPath);
    
    const newStats = fs.statSync(tempPath);
    if (newStats.size < stats.size) {
      fs.renameSync(tempPath, filePath);
      console.log(`✅ Compressé: ${path.basename(filePath)} (${fileSizeKB.toFixed(1)}KB → ${(newStats.size/1024).toFixed(1)}KB)`);
    } else {
      fs.unlinkSync(tempPath);
      console.log(`⏭️ Déjà optimal: ${path.basename(filePath)}`);
    }
  } catch (error) {
    console.error(`❌ Erreur: ${path.basename(filePath)}`, error.message);
  }
}

async function scanDirectory(directory) {
  if (!fs.existsSync(directory)) return;
  
  const files = fs.readdirSync(directory);
  
  for (const file of files) {
    const filePath = path.join(directory, file);
    if (fs.statSync(filePath).isDirectory()) {
      await scanDirectory(filePath);
    } else if (/\.(jpg|jpeg|png|webp)$/i.test(file)) {
      await compressImage(filePath);
    }
  }
}

async function main() {
  console.log('🔄 Compression des images...\n');
  
  for (const folder of folders) {
    console.log(`📁 Dossier: ${folder}`);
    await scanDirectory(folder);
  }
  
  console.log('\n🎉 Compression terminée !');
}

main().catch(console.error);