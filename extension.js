'use strict';

// The themes only colour what a grammar has tokenised. Kotlin has no built-in grammar in
// VS Code or Cursor, so without a Kotlin extension .kt files show as plain text. This file
// offers, once, to install Kotlin by JetBrains when a Kotlin project is open with one of
// these themes and no installed extension provides the Kotlin grammar.

const vscode = require('vscode');

const THEMES = ['Dark Kotlin', 'Dark TS'];
const KOTLIN_EXTENSION = 'JetBrains.kotlin-server';
const KOTLIN_SCOPE = 'source.kotlin';
const NEVER_KEY = 'jvmDarkThemes.kotlinOffer';

/** True when any installed extension contributes the Kotlin TextMate grammar. */
function hasKotlinGrammar(extensions) {
  return extensions.some((ext) => {
    const grammars = (ext.packageJSON && ext.packageJSON.contributes && ext.packageJSON.contributes.grammars) || [];
    return grammars.some((g) => g.scopeName === KOTLIN_SCOPE && !g.injectTo);
  });
}

function usesOurTheme() {
  return THEMES.includes(vscode.workspace.getConfiguration('workbench').get('colorTheme'));
}

async function installKotlin() {
  try {
    await vscode.commands.executeCommand('workbench.extensions.installExtension', KOTLIN_EXTENSION);
    vscode.window.showInformationMessage('Kotlin by JetBrains is installed. Kotlin files now get full colours.');
  } catch (err) {
    await vscode.commands.executeCommand('workbench.extensions.search', `@id:${KOTLIN_EXTENSION}`);
  }
}

let asking = false;

async function offerKotlin(ctx) {
  if (asking || !usesOurTheme() || hasKotlinGrammar(vscode.extensions.all)) return;
  if (ctx.globalState.get(NEVER_KEY) === 'never') return;
  asking = true;
  try {
    const answer = await vscode.window.showInformationMessage(
      'Kotlin files show without colours because no Kotlin extension is installed. Install Kotlin by JetBrains?',
      'Install',
      'Not now',
      "Don't ask again",
    );
    if (answer === 'Install') await installKotlin();
    else if (answer === "Don't ask again") await ctx.globalState.update(NEVER_KEY, 'never');
  } finally {
    asking = false;
  }
}

function activate(ctx) {
  ctx.subscriptions.push(
    vscode.commands.registerCommand('jvmDarkThemes.installKotlin', installKotlin),
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration('workbench.colorTheme')) offerKotlin(ctx);
    }),
  );
  offerKotlin(ctx);
}

function deactivate() {}

module.exports = { activate, deactivate, hasKotlinGrammar };
