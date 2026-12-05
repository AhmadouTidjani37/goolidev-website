#!/bin/bash

echo "🖼️ Conversion des images en WebP..."

# Dossiers à traiter
DIRECTORIES=("public" "src/assets/images" "src/assets")

# Parcourir chaque dossier
for DIR in "${DIRECTORIES[@]}"; do
  if [ -d "$DIR" ]; then
    echo "📁 Traitement du dossier: $DIR"
    
    # Convertir les JPG/JPEG
    find "$DIR" -type f \( -iname "*.jpg" -o -iname "*.jpeg" \) | while read file; do
      output="${file%.*}.webp"
      if [ ! -f "$output" ]; then
        cwebp -q 80 "$file" -o "$output"
        echo "✅ Converti: $file → $output"
      else
        echo "⏭️ Déjà existant: $output"
      fi
    done
    
    # Convertir les PNG
    find "$DIR" -type f -iname "*.png" | while read file; do
      output="${file%.*}.webp"
      if [ ! -f "$output" ]; then
        cwebp -q 80 "$file" -o "$output"
        echo "✅ Converti: $file → $output"
      else
        echo "⏭️ Déjà existant: $output"
      fi
    done
  else
    echo "⚠️ Dossier inexistant: $DIR"
  fi
done

echo "🎉 Conversion terminée !"