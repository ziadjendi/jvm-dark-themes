'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const Module = require('module');

const root = path.join(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

test('every contributed theme and grammar file exists and is valid JSON', () => {
  const files = [...pkg.contributes.themes, ...pkg.contributes.grammars].map((c) => c.path);
  for (const file of files) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    assert.doesNotThrow(() => JSON.parse(text), file);
  }
});

test('theme labels match the names inside the theme files', () => {
  for (const t of pkg.contributes.themes) {
    const theme = JSON.parse(fs.readFileSync(path.join(root, t.path), 'utf8'));
    assert.strictEqual(theme.name, t.label);
    assert.strictEqual(theme.type, 'dark');
  }
});

test('every colour is a valid hex colour', () => {
  for (const t of pkg.contributes.themes) {
    const text = fs.readFileSync(path.join(root, t.path), 'utf8');
    for (const c of text.match(/"#[0-9A-Za-z]*"/g) || []) {
      assert.match(c, /^"#([0-9A-Fa-f]{3,4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})"$/, `${t.path}: ${c}`);
    }
  }
});

test('grammar regexes compile', () => {
  const walk = (node, file) => {
    if (!node || typeof node !== 'object') return;
    for (const key of ['match', 'begin', 'end']) {
      if (typeof node[key] === 'string') {
        // Oniguruma syntax is close enough to JavaScript for these simple patterns.
        assert.doesNotThrow(() => new RegExp(node[key]), `${file}: ${node[key]}`);
      }
    }
    Object.values(node).forEach((v) => walk(v, file));
  };
  for (const g of pkg.contributes.grammars) walk(JSON.parse(fs.readFileSync(path.join(root, g.path), 'utf8')), g.path);
});

test('Kotlin grammar detection ignores injections and finds a real grammar', () => {
  const original = Module._load;
  Module._load = (request, ...rest) => (request === 'vscode' ? {} : original(request, ...rest));
  const { hasKotlinGrammar } = require('../extension');
  Module._load = original;
  const ext = (grammars) => ({ packageJSON: { contributes: { grammars } } });
  assert.strictEqual(hasKotlinGrammar([ext([{ scopeName: 'kotlin.x.injection', injectTo: ['source.kotlin'] }])]), false);
  assert.strictEqual(hasKotlinGrammar([ext([{ scopeName: 'source.kotlin', language: 'kotlin' }])]), true);
  assert.strictEqual(hasKotlinGrammar([{ packageJSON: {} }]), false);
});
