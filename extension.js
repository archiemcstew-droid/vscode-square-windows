'use strict';

const vscode = require('vscode');

const BUILTIN_COMMANDS = {
  arrangeGrid: 'workbench.action.editorLayoutTwoByTwo',
  maximizeGroup: 'workbench.action.maximizeEditor',
  restoreGrid: 'workbench.action.restoreEditors'
};

/** @param {vscode.ExtensionContext} context */
function activate(context) {
  // The toggle state is local to this extension host. The explicit Enlarge and
  // Restore commands are also provided for users who invoke VS Code's built-in
  // sizing commands directly.
  let isMaximized = false;

  const runBuiltin = async (commandId, description) => {
    const availableCommands = await vscode.commands.getCommands(true);
    if (!availableCommands.includes(commandId)) {
      throw new Error(`VS Code command '${commandId}' is unavailable.`);
    }
    await vscode.commands.executeCommand(commandId);
  };

  const showCommandError = (action, error) => {
    const detail = error instanceof Error ? error.message : String(error);
    void vscode.window.showErrorMessage(`Square Windows could not ${action}: ${detail}`);
  };

  context.subscriptions.push(
    vscode.commands.registerCommand('squareWindows.arrangeGrid', async () => {
      try {
        await runBuiltin(BUILTIN_COMMANDS.arrangeGrid, 'arrange editor groups');
      } catch (error) {
        showCommandError('arrange the editor groups', error);
      }
    }),
    vscode.commands.registerCommand('squareWindows.maximizeGroup', async () => {
      try {
        await runBuiltin(BUILTIN_COMMANDS.maximizeGroup, 'enlarge the active group');
        isMaximized = true;
      } catch (error) {
        showCommandError('enlarge the active group', error);
      }
    }),
    vscode.commands.registerCommand('squareWindows.restoreGrid', async () => {
      try {
        await runBuiltin(BUILTIN_COMMANDS.restoreGrid, 'restore editor group sizes');
        isMaximized = false;
      } catch (error) {
        showCommandError('restore editor group sizes', error);
      }
    }),
    vscode.commands.registerCommand('squareWindows.toggleMaximize', async () => {
      const commandId = isMaximized
        ? BUILTIN_COMMANDS.restoreGrid
        : BUILTIN_COMMANDS.maximizeGroup;
      try {
        await runBuiltin(commandId, 'toggle the active group size');
        isMaximized = !isMaximized;
      } catch (error) {
        showCommandError('toggle the active group size', error);
      }
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
