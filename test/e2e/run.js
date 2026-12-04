'use strict';

// Launches a real VS Code with the companion loaded and runs test/e2e/suite.js inside it.
// NERVEDECK_VSCODE_PLUGIN (a built NerveDeck `vscode` plugin) makes the suite drive VS Code through it.
// VSCODE_VERSION picks the VS Code build (default: stable); VSCODE_PATH runs an installed one instead
// (e.g. /usr/bin/code-oss). The suite's fake companion hub writes its discovery file to a temp path.

const path = require('path');
const fs = require('fs');
const os = require('os');
const { runTests } = require('@vscode/test-electron');

async function main() {
  const workspace = path.join(__dirname, 'workspace');
  for (const f of fs.readdirSync(path.join(workspace, 'out'))) if (f.endsWith('.marker')) fs.rmSync(path.join(workspace, 'out', f));
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'nd-vscode-user-'));
  const discovery = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'nd-hub-')), 'companion-hub.json');
  await runTests({
    ...(process.env.VSCODE_PATH ? { vscodeExecutablePath: process.env.VSCODE_PATH } : { version: process.env.VSCODE_VERSION || 'stable' }),
    extensionDevelopmentPath: path.resolve(__dirname, '../..'),
    extensionTestsPath: path.join(__dirname, 'suite.js'),
    launchArgs: [workspace, '--user-data-dir', userData, '--disable-workspace-trust', '--skip-welcome', '--skip-release-notes'],
    extensionTestsEnv: { NERVEDECK_VSCODE_PLUGIN: process.env.NERVEDECK_VSCODE_PLUGIN || '', NERVEDECK_COMPANION_DISCOVERY: discovery },
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
