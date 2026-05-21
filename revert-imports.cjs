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

  const isAppTsx = file.endsWith('App.tsx');
  const isMainTsx = file.endsWith('main.tsx');
  const isComponent = file.includes('\\app\\components\\') || file.includes('/app/components/');
  const isPage = file.includes('\\app\\pages\\') || file.includes('/app/pages/');
  const isStore = file.includes('\\store\\') || file.includes('/store/');
  const isLib = file.includes('\\lib\\') || file.includes('/lib/');

  if (isAppTsx) {
    content = content.replace(/['"]@\/components\/common\/(.*)['"]/g, "'./components/$1'");
    content = content.replace(/['"]@\/features\/ai-stylist\/(.*)['"]/g, "'./components/$1'");
    content = content.replace(/['"]@\/pages\/(.*)['"]/g, "'./pages/$1'");
  } else if (isMainTsx) {
    content = content.replace(/['"]@\/app\/(.*)['"]/g, "'./app/$1'");
    content = content.replace(/['"]@\/styles\/theme\/(.*)['"]/g, "'./styles/$1'");
  } else if (isComponent) {
    // Component at depth 2 (e.g. app/components/X.tsx)
    const isUiComponent = file.includes('\\ui\\') || file.includes('/ui/');
    
    // Prefix for going to src root from components is ../../ 
    // Wait, from src/app/components/ it's ../../
    const p = isUiComponent ? '../../../' : '../../';

    content = content.replace(/['"]@\/data\/mockData['"]/g, `'${p}lib/mockData'`);
    content = content.replace(/['"]@\/app\/store\/(.*)['"]/g, `'${p}store/$1'`);
    content = content.replace(/['"]@\/components\/ui\/(.*)['"]/g, isUiComponent ? `'./$1'` : `'./ui/$1'`);
    content = content.replace(/['"]@\/components\/common\/(.*)['"]/g, isUiComponent ? `'../$1'` : `'./$1'`);
    content = content.replace(/['"]@\/components\/product\/(.*)['"]/g, isUiComponent ? `'../$1'` : `'./$1'`);
    content = content.replace(/['"]@\/features\/home\/(.*)['"]/g, isUiComponent ? `'../$1'` : `'./$1'`);
    content = content.replace(/['"]@\/features\/product-details\/(.*)['"]/g, isUiComponent ? `'../$1'` : `'./$1'`);
    content = content.replace(/['"]@\/features\/ai-stylist\/(.*)['"]/g, isUiComponent ? `'../$1'` : `'./$1'`);
  } else if (isPage) {
    // Pages at depth 2 (src/app/pages/X.tsx) -> src root is ../../
    content = content.replace(/['"]@\/data\/mockData['"]/g, "'../../lib/mockData'");
    content = content.replace(/['"]@\/app\/store\/(.*)['"]/g, "'../../store/$1'");
    content = content.replace(/['"]@\/components\/[^\/]+\/(.*)['"]/g, "'../components/$1'");
    content = content.replace(/['"]@\/features\/[^\/]+\/(.*)['"]/g, "'../components/$1'");
  }

  // Any remaining generic @/styles/theme to relative
  content = content.replace(/['"]@\/styles\/theme\/(.*)['"]/g, "'../../styles/$1'");

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Reverted imports in ${file}`);
  }
});
console.log('Revert done!');
