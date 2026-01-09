import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const blogDir = path.join(__dirname, 'src', 'content', 'blog');
const files = fs.readdirSync(blogDir).filter(f => f.endsWith('.md'));

let fixed = 0;

files.forEach(file => {
  const filePath = path.join(blogDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix tags and category arrays: ensure proper indentation
  content = content.replace(/^tags:\s*\n([^\n]*- )/gm, (match, items) => {
    // Check if items are already indented with 2 spaces
    if (items.startsWith('  -')) {
      return match; // Already correct
    }
    // Add proper indentation
    return match.replace(/\n(\s*)- /g, '\n  - ');
  });

  content = content.replace(/^category:\s*\n([^\n]*- )/gm, (match, items) => {
    if (items.startsWith('  -')) {
      return match;
    }
    return match.replace(/\n(\s*)- /g, '\n  - ');
  });

  fs.writeFileSync(filePath, content);
  fixed++;
});

console.log(`Fixed ${fixed} files`);
