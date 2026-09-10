const fs = require("fs");
const path = require("path");

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach((f) => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else {
      callback(dirPath);
    }
  });
}

const toolsDir = path.join(__dirname, "../src/app/tools");
let count = 0;

walkDir(toolsDir, (filePath) => {
  if (filePath.endsWith(".tsx")) {
    let content = fs.readFileSync(filePath, "utf8");
    const original = content;

    // Remove import
    content = content.replace(/import\s+AffiliateBox\s+from\s+["']@\/components\/ads\/AffiliateBox["'];?\r?\n?/g, "");

    // Remove JSX usage
    content = content.replace(/\r?\n?\s*<AffiliateBox\s+category=["'][^"']+["']\s*\/>/g, "");

    if (content !== original) {
      fs.writeFileSync(filePath, content, "utf8");
      console.log(`Cleaned: ${path.relative(path.join(__dirname, ".."), filePath)}`);
      count++;
    }
  }
});

console.log(`Removed AffiliateBox from ${count} tool files.`);

// Remove the component file itself
const compFile = path.join(__dirname, "../src/components/ads/AffiliateBox.tsx");
if (fs.existsSync(compFile)) {
  fs.unlinkSync(compFile);
  console.log("Deleted src/components/ads/AffiliateBox.tsx");
}

