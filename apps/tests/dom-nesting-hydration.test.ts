import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const APPS_ROOT = path.resolve(__dirname, '..');

/**
 * Regex to detect `<Skeleton` directly or indirectly enclosed within `<p ...>` before closing `</p>`
 */
export function findSkeletonInsideP(content: string): { line: number; match: string }[] {
  const violations: { line: number; match: string }[] = [];
  // Tokenize or inspect lines for `<p` followed by `<Skeleton` before `</p>`
  const lines = content.split(/\r?\n/);
  let insidePTag = false;
  let pStartLine = 0;
  let pSnippet = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (!insidePTag && /<p\b[^>]*>/i.test(line)) {
      insidePTag = true;
      pStartLine = i + 1;
      pSnippet = line;

      // Check if it immediately closes on the same line
      if (/<\/p>/i.test(line)) {
        if (/<Skeleton\b/i.test(line)) {
          violations.push({ line: pStartLine, match: line.trim() });
        }
        insidePTag = false;
        pSnippet = '';
        continue;
      }
    }

    if (insidePTag) {
      pSnippet += ' ' + line;
      if (/<Skeleton\b/i.test(line)) {
        violations.push({ line: pStartLine, match: pSnippet.trim() });
      }
      if (/<\/p>/i.test(line)) {
        insidePTag = false;
        pSnippet = '';
      }
    }
  }

  return violations;
}

function getAllTsxFiles(dir: string, fileList: string[] = []): string[] {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.next') {
        getAllTsxFiles(fullPath, fileList);
      }
    } else if (file.endsWith('.tsx')) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

describe('HTML DOM Nesting & Hydration Safety (div inside p)', () => {
  it('detects sample violation when Skeleton is placed inside p tag', () => {
    const sampleViolation = `
      <p className="mt-3 text-2xl font-black">
        {data ? data.value : <Skeleton className="h-8 w-28" />}
      </p>
    `;
    const result = findSkeletonInsideP(sampleViolation);
    assert.strictEqual(result.length, 1);
  });

  it('allows Skeleton inside div, section, main, or other block containers', () => {
    const validSample = `
      <div className="mt-3 text-2xl font-black">
        {data ? data.value : <Skeleton className="h-8 w-28" />}
      </div>
    `;
    const result = findSkeletonInsideP(validSample);
    assert.strictEqual(result.length, 0);
  });

  it('ensures no TSX page in apps/app places Skeleton inside a <p> tag', () => {
    const appDir = path.join(APPS_ROOT, 'app');
    const tsxFiles = getAllTsxFiles(appDir);
    const allViolations: { file: string; line: number; match: string }[] = [];

    for (const file of tsxFiles) {
      const content = fs.readFileSync(file, 'utf-8');
      const violations = findSkeletonInsideP(content);
      for (const v of violations) {
        allViolations.push({
          file: path.relative(APPS_ROOT, file),
          line: v.line,
          match: v.match,
        });
      }
    }

    assert.deepStrictEqual(
      allViolations,
      [],
      `Ditemukan elemen <Skeleton> di dalam tag <p> yang memicu hydration error: ${JSON.stringify(allViolations, null, 2)}`
    );
  });
});
