// Script para verificar se as imagens dos livros estão presentes
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, '..', 'public', 'images');
const requiredImages = [
  'box-tolkien.jpg',
  'box-tolkien-2.jpg',
  'box-tolkien-3.jpg',
  'silmarillion.jpg',
  'silmarillion-2.jpg',
  'silmarillion-3.jpg',
  'hobbit.jpg',
  'hobbit-2.jpg',
  'hobbit-3.jpg'
];

console.log('🔍 Verificando imagens dos livros...\n');

const missing = [];
const found = [];

requiredImages.forEach(image => {
  const imagePath = path.join(imagesDir, image);
  if (fs.existsSync(imagePath)) {
    found.push(image);
    console.log(`✅ ${image}`);
  } else {
    missing.push(image);
    console.log(`❌ ${image} - FALTANDO`);
  }
});

console.log(`\n📊 Resumo:`);
console.log(`   ✅ Encontradas: ${found.length}/${requiredImages.length}`);
console.log(`   ❌ Faltando: ${missing.length}/${requiredImages.length}`);

if (missing.length > 0) {
  console.log(`\n⚠️  Adicione as seguintes imagens em public/images/:`);
  missing.forEach(img => console.log(`   - ${img}`));
  process.exit(1);
} else {
  console.log(`\n🎉 Todas as imagens estão presentes!`);
  process.exit(0);
}

