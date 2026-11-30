import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
test('all top-level relative module imports are included in the reusable template', () => {
  for (const file of readdirSync(root).filter(name => name.endsWith('.mjs'))) {
    const url = new URL(file, root), source = readFileSync(url, 'utf8');
    for (const match of source.matchAll(/(?:from\s+|import\s*\()(['"])(\.[^'"]+)\1/g)) {
      assert.ok(existsSync(new URL(match[2], url)), `${file}: missing ${match[2]}`);
    }
  }
  const html = readFileSync(new URL('index.html', root), 'utf8');
  assert.ok(!html.includes('<base '));
  for (const file of ['desktop-resume.mjs', 'liquid-glass.mjs', 'mac-cursors.css', 'sample.html', 'mobile-pan.mjs', 'scene-loading.mjs']) {
    assert.ok(existsSync(new URL(file, root)));
  }
});

test('repository and template guides default to English with Chinese on separate pages', () => {
  for (const directory of [root, new URL('../../', import.meta.url)]) {
    const english = readFileSync(new URL('README.md', directory), 'utf8');
    const chinese = readFileSync(new URL('README.zh-CN.md', directory), 'utf8');
    assert.ok(english.startsWith('# '));
    assert.ok(english.includes('English · [简体中文](README.zh-CN.md)'));
    assert.ok(chinese.includes('[English](README.md) · 简体中文'));
    for (const text of [english, chinese]) {
      for (const feature of ['Resume.pdf', 'Happy Macintosh', 'View project']) assert.ok(text.includes(feature));
    }
  }
});
