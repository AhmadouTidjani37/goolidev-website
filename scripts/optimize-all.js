// scripts/optimize-all.js
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Optimisation complète des images...\n');

// Fonction pour supprimer les fichiers temporaires
function cleanTempFiles() {
  console.log('🧹 Nettoyage des fichiers temporaires...');
  
  const folders = ['public', 'src/assets/images'];
  
  for (const folder of folders) {
    if (fs.existsSync(folder)) {
      const files = fs.readdirSync(folder);
      for (const file of files) {
        if (file.startsWith('temp_') || file.startsWith('optimized_')) {
          const filePath = path.join(folder, file);
          fs.unlinkSync(filePath);
          console.log(`   Supprimé: ${file}`);
        }
      }
    }
  }
}

try {
  // Nettoyer les fichiers temporaires existants
  cleanTempFiles();
  
  // 1. Conversion en WebP
  console.log('\n📦 Étape 1/3: Conversion en WebP...');
  execSync('node scripts/convert-webp.js', { stdio: 'inherit' });
  
  // 2. Compression des images
  console.log('\n🗜️ Étape 2/3: Compression des images...');
  execSync('node scripts/compress-images.js', { stdio: 'inherit' });
  
  // 3. Build du projet
  console.log('\n🏗️ Étape 3/3: Build du projet...');
  execSync('npm run build', { stdio: 'inherit' });
  
  // Nettoyage final
  cleanTempFiles();
  
  console.log('\n✅ Optimisation complète terminée avec succès !');
  console.log('📁 Le build se trouve dans le dossier "build"');
  
} catch (error) {
  console.error('\n❌ Erreur pendant l\'optimisation:', error.message);
  process.exit(1);
}