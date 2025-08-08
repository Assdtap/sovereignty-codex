// indexer.js
const fs   = require("fs").promises;
const path = require("path");

// Point this at your codex directory:
// Either a subfolder of this repo…
// const CODEX_DIR = path.join(__dirname, "SIN_Core");
// …or the absolute path on your device:
const CODEX_DIR = "/data/data/com.termux/files/home/sovereignty-codex/SIN_Core";

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(fullPath);
    } else {
      console.log("📄 Found:", fullPath);
      // TODO: add your Algolia indexing here
    }
  }
}

async function main() {
  console.log("Starting indexing…");
  await walk(CODEX_DIR);
  console.log("Indexing complete!");
}

main().catch(err => {
  console.error("Indexer error:", err.message);
  process.exit(1);
});
// indexer.js
const fs   = require("fs").promises;
const path = require("path");

// Update this to your actual folder
const CODEX_DIR = "/data/data/com.termux/files/home/sovereignty-codex/SIN_Core";

async function walk(dir) {
  // Read directory entries with their types
  const entries = await fs.readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    // ← Make sure the `if` is here!
    if (entry.isDirectory()) {
      await walk(fullPath);
    } else {
      console.log("📄 Found:", fullPath);
      // TODO: add your Algolia indexing here
    }
  }
}

async function main() {
  console.log("Starting indexing…");
  await walk(CODEX_DIR);
  console.log("Indexing complete!");
}

main().catch(err => {
  console.error("Indexer error:", err.message);
  process.exit(1);
});
nl -ba indexer.js | sed -n '1,20p'

nl -ba indexer.js | sed -n '1,20p'
pwd
ls -la
file indexer.js
wc -l indexer.js
cat -n indexer.js | head -n 30
pwd
ls -la
pwd && ls -la indexer.js && wc -l indexer.js
cd ~/sovereignty-codex
rm -f indexer.js
cd ~/sovereignty-codex
rm -f indexer.jspcd ~/sovereignty-codex
rm -f indexer.js indexer.jsp
touch indexer.js
echo "// New indexer scaffold begins here" > indexer.js

// New indexer scaffold begins here

const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

const entries = scanVault(VAULT_PATH);
writeIndex(entries);
entries.push({
  filename: file,
  path: fullPath,
  size: stats.size,
  modified: stats.mtime
});
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

const entries = scanVault(VAULT_PATH);
writeIndex(entries);
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

const entries = scanVault(VAULT_PATH);
writeIndex(entries);
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

const entries = scanVault(VAULT_PATH);
writeIndex(entries);const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

const entries = scanVault(VAULT_PATH);
writeIndex(entries);
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

const entries = scanVault(VAULT_PATH);
writeIndex(entries);
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

const entries = scanVault(VAULT_PATH);
writeIndex(entries);
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

const entries = scanVault(VAULT_PATH);
writeIndex(entries);
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

// ✅ Correct order: scan first, then write
const entries = scanVault(VAULT_PATH);
writeIndex(entries);
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

// ✅ Execution starts here
const entries = scanVault(VAULT_PATH);
writeIndex(entries);
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

// ✅ Execution starts here
const entries = scanVault(VAULT_PATH);
writeIndex(entries);
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

// ✅ Execution starts here
const entries = scanVault(VAULT_PATH);
writeIndex(entries);
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

// ✅ Execution starts here
const entries = scanVault(VAULT_PATH);
writeIndex(entries);
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path: fullPath,
        size: stats.size,
        modified: stats.mtime,
        type: path.extname(file).slice(1),
        tags: [] // placeholder for semantic classification
      });
    }
  });

  return entries;
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

// ✅ Execution starts here
const entries = scanVault(VAULT_PATH);
writeIndex(entries);
const fs = require('fs');
const path = require('path');

function tagFiles(entries) {
  const keywordMap = {
    forgiveness:   ['mercy', 'grace', 'repentance'],
    strength:      ['resilience', 'power', 'endurance'],
    'divine-purpose': ['calling', 'sacred', 'mission']
  };

  entries.forEach(entry => {
    try {
      const text = fs.readFileSync(entry.path, 'utf-8').toLowerCase();
      for (const [tag, words] of Object.entries(keywordMap)) {
        if (words.some(w => text.includes(w))) {
          entry.tags.push(tag);
        }
      }
    } catch (err) {
      console.warn(`⚠️ Could not read ${entry.path}: ${err.message}`);
    }
  });
}
function tagFiles(entries) {
  const keywordMap = {
    forgiveness: ['mercy', 'grace', 'repentance'],
    strength: ['resilience', 'power', 'endurance'],
    'divine-purpose': ['calling', 'sacred', 'mission']
  };

  entries.forEach(entry => {
    try {
      const text = fs.readFileSync(entry.path, 'utf-8').toLowerCase();
      for (const [tag, words] of Object.entries(keywordMap)) {
        if (words.some(w => text.includes(w))) {
          entry.tags.push(tag);
        }
      }
    } catch (err) {
      console.warn(`⚠️ Could not read ${entry.path}: ${err.message}`);
    }
  });
}
const fs = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats    = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path:     fullPath,
        size:     stats.size,
        modified: stats.mtime,
        type:     path.extname(file).slice(1),
        tags:     []
      });
    }
  });

  return entries;
}

function tagFiles(entries) {
  const keywordMap = {
    forgiveness:     ['mercy', 'grace', 'repentance'],
    strength:        ['resilience', 'power', 'endurance'],
    'divine-purpose': ['calling', 'sacred', 'mission']
  };

  entries.forEach(entry => {
    try {
      const text = fs.readFileSync(entry.path, 'utf-8').toLowerCase();
      for (const [tag, words] of Object.entries(keywordMap)) {
        if (words.some(w => text.includes(w))) {
          entry.tags.push(tag);
        }
      }
    } catch (err) {
      console.warn(`⚠️ Could not read ${entry.path}: ${err.message}`);
    }
  });
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

// ✅ Execution starts here
const entries = scanVault(VAULT_PATH);
tagFiles(entries);
writeIndex(entries);
const fs   = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats    = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path:     fullPath,
        size:     stats.size,
        modified: stats.mtime,
        type:     path.extname(file).slice(1),
        tags:     []
      });
    }
  });

  return entries;
}

function tagFiles(entries) {
  const keywordMap = {
    forgiveness:     ['mercy', 'grace', 'repentance'],
    strength:        ['resilience', 'power', 'endurance'],
    'divine-purpose': ['calling', 'sacred', 'mission']
  };

  entries.forEach(entry => {
    try {
      const text = fs.readFileSync(entry.path, 'utf-8').toLowerCase();
      for (const [tag, words] of Object.entries(keywordMap)) {
        if (words.some(w => text.includes(w))) {
          entry.tags.push(tag);
        }
      }
    } catch (err) {
      console.warn(`⚠️ Could not read ${entry.path}: ${err.message}`);
    }
  });
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

// ✅ Execution starts here
const entries = scanVault(VAULT_PATH);
tagFiles(entries);
writeIndex(entries);
const fs   = require('fs');
const path = require('path');

const VAULT_PATH = path.resolve(process.env.HOME, 'SIN_Core');
const INDEX_PATH = path.resolve(__dirname, 'index.json');

function scanVault(dir) {
  const entries = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const stats    = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        filename: file,
        path:     fullPath,
        size:     stats.size,
        modified: stats.mtime,
        type:     path.extname(file).slice(1),
        tags:     []
      });
    }
  });

  return entries;
}

function tagFiles(entries) {
  const keywordMap = {
    forgiveness:     ['mercy', 'grace', 'repentance'],
    strength:        ['resilience', 'power', 'endurance'],
    'divine-purpose': ['calling', 'sacred', 'mission']
  };

  entries.forEach(entry => {
    try {
      const text = fs.readFileSync(entry.path, 'utf-8').toLowerCase();
      for (const [tag, words] of Object.entries(keywordMap)) {
        if (words.some(w => text.includes(w))) {
          entry.tags.push(tag);
        }
      }
    } catch (err) {
      console.warn(`⚠️ Could not read ${entry.path}: ${err.message}`);
    }
  });
}

function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

// ✅ Execution starts here
const entries = scanVault(VAULT_PATH);
tagFiles(entries);
writeIndex(entries);
// indexer.js

const fs   = require("fs");
const path = require("path");

// ─── CONFIGURATION ──────────────────────────────────────────────────────────────
// Where your vault lives:
const VAULT_PATH = path.join(__dirname, "SIN_Core");
// Where to dump your JSON index:
const INDEX_PATH = path.join(__dirname, "index.json");
// ────────────────────────────────────────────────────────────────────────────────

// Recursively scan VAULT_PATH for files and return an array of file‐entry objects
function scanVault(dir) {
  const entries = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, item.name);

    if (item.isDirectory()) {
      entries.push(...scanVault(fullPath));
    } else {
      entries.push({
        name: item.name,
        path: fullPath,
        mtime: fs.statSync(fullPath).mtime.getTime()
      });
    }
  }
  return entries;
}

// Example tagging: add file extension and a dummy “tags” array
function tagFiles(entries) {
  for (const entry of entries) {
    entry.ext  = path.extname(entry.name).slice(1);
    entry.tags = [entry.ext || "unknown"];
  }
}

// Write the final array of entries to INDEX_PATH as pretty‐printed JSON
function writeIndex(entries) {
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2));
  console.log(`Indexed ${entries.length} files to ${INDEX_PATH}`);
}

// ✅ Execution starts here
const entries = scanVault(VAULT_PATH);
tagFiles(entries);
writeIndex(entries);
[
  {
    "name": "welcome.md",
    "path": "/Users/travis/sovereignty-codex/SIN_Core/welcome.md",
    "mtime": 1722019200000,
    "ext": "md",
    "tags": ["md"]
  },
  {
    "name": "chapter1.txt",
    "path": "/Users/travis/sovereignty-codex/SIN_Core/texts/chapter1.txt",
    "mtime": 1722105600000,
    "ext": "txt",
    "tags": ["txt"]
  },
  {
    "name": "diagram.svg",
    "path": "/Users/travis/sovereignty-codex/SIN_Core/assets/diagram.svg",
    "mtime": 1722192000000,
    "ext": "svg",
    "tags": ["svg"]
  }
]
[
  {
    "name": "welcome.md",
    "path": "/Users/travis/sovereignty-codex/SIN_Core/welcome.md",
    "mtime": 1722019200000,
    "ext": "md",
    "tags": ["md"]
  },
  {
    "name": "chapter1.txt",
    "path": "/Users/travis/sovereignty-codex/SIN_Core/texts/chapter1.txt",
    "mtime": 1722105600000,
    "ext": "txt",
    "tags": ["txt"]
  },
  {
    "name": "diagram.svg",
    "path": "/Users/travis/sovereignty-codex/SIN_Core/assets/diagram.svg",
    "mtime": 1722192000000,
    "ext": "svg",
    "tags": ["svg"]
  }
]
[
  {
    "name": "welcome.md",
    "path": "/Users/travis/sovereignty-codex/SIN_Core/welcome.md",
    "mtime": 1722019200000,
    "ext": "md",
    "tags": ["md"]
  },
  {
    "name": "chapter1.txt",
    "path": "/Users/travis/sovereignty-codex/SIN_Core/texts/chapter1.txt",
    "mtime": 1722105600000,
    "ext": "txt",
    "tags": ["txt"]
  },
  {
    "name": "diagram.svg",
    "path": "/Users/travis/sovereignty-codex/SIN_Core/assets/diagram.svg",
    "mtime": 1722192000000,
    "ext": "svg",
    "tags": ["svg"]
  }
]
{
  "name": "diagram.svg",
  "path": "/Users/travis/sovereignty-codex/SIN_Core/assets/diagram.svg",
  "mtime": 1722192000000,
  "ext": "svg",
  "tags": ["svg"]
}
npm install openai pinecone-client chokidar


[H

x
[F
