#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const watch = process.argv.includes('--watch');

console.log('[Build] JP Meeting Caption Translator Extension');
console.log('[Build] Source structure is already compiled.');
console.log('[Build] Extension is ready in dist/ directory');

// Optional: Verify critical files exist
const criticalFiles = [
  'manifest.json',
  'content.js',
  'serviceWorker.js',
  'popup.html',
  'options.html'
];

const distDir = __dirname;
const missing = criticalFiles.filter(f => !fs.existsSync(path.join(distDir, f)));

if (missing.length > 0) {
  console.error('[Build ERROR] Missing critical files:', missing);
  process.exit(1);
}

console.log('[Build] ✓ All critical files present');
console.log('[Build] ✓ Build completed successfully');
console.log('\nNext steps:');
console.log('1. Open Chrome and navigate to chrome://extensions');
console.log('2. Enable "Developer mode" (toggle in top right)');
console.log('3. Click "Load unpacked"');
console.log('4. Select this directory');
