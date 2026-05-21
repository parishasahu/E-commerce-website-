const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.resolve(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.css')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk(srcDir);

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // Replace mockData
  content = content.replace(/['"](\.\.\/)*lib\/mockData['"]/g, "'@/data/mockData'");
  content = content.replace(/['"](\.\/)*lib\/mockData['"]/g, "'@/data/mockData'");

  // Replace stores
  content = content.replace(/['"](\.\.\/)*store\/(useCartStore|useWishlistStore)['"]/g, "'@/app/store/$2'");
  content = content.replace(/['"](\.\/)*store\/(useCartStore|useWishlistStore)['"]/g, "'@/app/store/$2'");

  // Replace common components
  const commonComponents = ['Navigation', 'Footer', 'FloatingAIButton', 'FloatingAITrigger'];
  commonComponents.forEach(c => {
    content = content.replace(new RegExp(`['"](\\.\\.\\/|\\.\\/)*components\\/${c}['"]`, 'g'), `'@/components/common/${c}'`);
    content = content.replace(new RegExp(`['"](\\.\\.\\/|\\.\\/)*app\\/components\\/${c}['"]`, 'g'), `'@/components/common/${c}'`);
  });

  // Replace product components
  const productComponents = ['ProductCard'];
  productComponents.forEach(c => {
    content = content.replace(new RegExp(`['"](\\.\\.\\/|\\.\\/)*components\\/${c}['"]`, 'g'), `'@/components/product/${c}'`);
    content = content.replace(new RegExp(`['"](\\.\\.\\/|\\.\\/)*app\\/components\\/${c}['"]`, 'g'), `'@/components/product/${c}'`);
    // Also internal component references like import { ProductCard } from './ProductCard' in same dir might need fixing,
    // but if we just use absolute, it's safer.
    content = content.replace(new RegExp(`['"]\\.\\/${c}['"]`, 'g'), `'@/components/product/${c}'`);
  });

  // Replace home features
  const homeFeatures = ['Hero', 'EditorialShowcase', 'FeaturedBrands', 'TrendingCollections', 'CompleteTheLook', 'Testimonials'];
  homeFeatures.forEach(c => {
    content = content.replace(new RegExp(`['"](\\.\\.\\/|\\.\\/)*components\\/${c}['"]`, 'g'), `'@/features/home/${c}'`);
    content = content.replace(new RegExp(`['"](\\.\\.\\/|\\.\\/)*app\\/components\\/${c}['"]`, 'g'), `'@/features/home/${c}'`);
  });

  // Replace product-details features
  const pdFeatures = ['ProductReviews', 'ProductSections'];
  pdFeatures.forEach(c => {
    content = content.replace(new RegExp(`['"](\\.\\.\\/|\\.\\/)*components\\/${c}['"]`, 'g'), `'@/features/product-details/${c}'`);
    content = content.replace(new RegExp(`['"](\\.\\.\\/|\\.\\/)*app\\/components\\/${c}['"]`, 'g'), `'@/features/product-details/${c}'`);
  });

  // Replace UI components
  content = content.replace(/['"](\.\.\/)*components\/ui\/([a-zA-Z0-9-]+)['"]/g, "'@/components/ui/$2'");
  content = content.replace(/['"](\.\/)*components\/ui\/([a-zA-Z0-9-]+)['"]/g, "'@/components/ui/$2'");
  content = content.replace(/['"]\.\.\/ui\/([a-zA-Z0-9-]+)['"]/g, "'@/components/ui/$1'");

  // Replace pages
  const pages = ['Home', 'SearchPage', 'ProductDetailsPage', 'WishlistPage', 'CartPage', 'CheckoutPage'];
  pages.forEach(p => {
    content = content.replace(new RegExp(`['"](\\.\\.\\/|\\.\\/)*pages\\/${p}['"]`, 'g'), `'@/pages/${p}'`);
    content = content.replace(new RegExp(`['"](\\.\\.\\/|\\.\\/)*app\\/pages\\/${p}['"]`, 'g'), `'@/pages/${p}'`);
  });

  // Replace CSS
  content = content.replace(/['"](\.\.\/)*styles\/(globals|theme|fonts)\.css['"]/g, "'@/styles/theme/$2.css'");
  content = content.replace(/['"]\.\/styles\/(globals|theme|fonts)\.css['"]/g, "'@/styles/theme/$1.css'");

  // Fix App.tsx specifically
  if (file.endsWith('App.tsx') || file.endsWith('main.tsx')) {
    content = content.replace(/['"]\.\/app\/pages\/(.*)['"]/g, "'@/pages/$1'");
    content = content.replace(/['"]\.\/app\/components\/(.*)['"]/g, "'@/components/common/$1'");
  }

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated imports in ${file}`);
  }
});
console.log('Done!');
