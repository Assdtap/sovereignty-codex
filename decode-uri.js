const { URL } = require('url');

// Read the Obsidian URI from the first argument
const uri = process.argv[2];
if (!uri) {
  console.error('Usage: node decode-uri.js "<obsidian-uri>"');
  process.exit(1);
}

// Parse and decode
const params = new URL(uri).searchParams;
const vault  = decodeURIComponent(params.get('vault'));
const file   = decodeURIComponent(params.get('file')).split('%2F').join('/');

console.log({ vault, file });
