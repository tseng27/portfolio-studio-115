// 修改 src/ 後執行 node scripts/build.cjs，重新產生 index.html。
// 圖示（Lucide）與授權文字沿用現有 index.html 裡的內容，不需要安裝套件。
const fs = require('fs'), path = require('path')
process.chdir(path.join(__dirname, '..'))
const read = f => fs.readFileSync(f, 'utf8')
const old = read('index.html')
const icons = old.match(/(?:<symbol id="i[\s\S]*?<\/symbol>)+/)[0]
const credit = old.match(/<\/script>(<!--[\s\S]*-->)<\/body>/)[1]
fs.writeFileSync('index.html', read('src/base.html')
  .replace('/*APP*/', () => read('src/ui.js'))
  .replace('/*BOOK*/', () => read('src/book.js'))
  .replace('/*ART*/', () => read('src/art.js'))
  .replace('<!--ICONS-->', () => icons)
  .replace('<!--CREDIT-->', () => credit))
