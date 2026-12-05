// scripts/optimize-images.js
const imagemin = require('imagemin');
const imageminWebp = require('imagemin-webp');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Dossiers à optimiser
const folders = [
  'public',
  'src/assets/images',
  'src/assets'
];

// Extensions à convertir
const extensions = ['.jpg', '.jpeg', '.png'];

// Fonction pour convertir en WebP avec sharp
async function convertToWebP(inputPath, outputPath) {
  try {
    await sharp(inputPath)
      .webp({ quality: 80, effort: 6 })
      .toFile(outputPath);
    console.log(`✅ Converti: ${inputPath} → ${outputPath}`);
  } catch (error) {
    console.error(`❌ Erreur conversion ${inputPath}:`, error.message);
  }
}

// Fonction pour optimiser les images existantes
async function optimizeImage(inputPath, outputPath) {
  try {
    await sharp(inputPath)
      .resize(1920, 1080, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 75, progressive: true })
      .png({ quality: 75, compressionLevel: 9 })
      .toFile(outputPath);
    console.log(`✅ Optimisé: ${inputPath} → ${outputPath}`);
  } catch (error) {
    console.error(`❌ Erreur optimisation ${inputPath}:`, error.message);
  }
}

// Fonction pour scanner un dossier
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
      const baseName = path.basename(file, ext);
      
      // Conversion en WebP
      if (extensions.includes(ext)) {
        const webpPath = path.join(directory, `${baseName}.webp`);
        if (!fs.existsSync(webpPath)) {
          await convertToWebP(filePath, webpPath);
        } else {
          console.log(`⏭️ Déjà existant: ${webpPath}`);
        }
      }
      
      // Optimisation des images existantes (optionnel)
      if (extensions.includes(ext) && !file.includes('.webp')) {
        const tempPath = path.join(directory, `temp_${file}`);
        await optimizeImage(filePath, tempPath);
        // Remplacer l'original par l'optimisé
        fs.renameSync(tempPath, filePath);
      }
    }
  }
}

// Fonction principale
async function main() {
  console.log('🖼️ Démarrage de l\'optimisation des images...\n');
  
  for (const folder of folders) {
    console.log(`📁 Scan du dossier: ${folder}`);
    await scanDirectory(folder);
  }
  
  console.log('\n🎉 Optimisation terminée !');
}

// Exécution
main().catch(console.error);