import { readFileSync, writeFileSync } from 'node:fs';

/** @param {string} file */
function readPackage(file) {
  /** @type {unknown} */
  const data = JSON.parse(readFileSync(file, 'utf8'));
  if (
    !data ||
    typeof data !== 'object' ||
    !('version' in data) ||
    typeof data.version !== 'string'
  ) {
    throw new Error(`Missing version in ${file}`);
  }
  return { ...data, version: data.version };
}

const { version } = readPackage('node_modules/lucide/package.json');
const pkg = readPackage('package.json');
pkg.version = `${version}-0`;
writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
console.log(`Synced version to ${pkg.version}`);
