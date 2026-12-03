# Square Windows

A small VS Code extension for arranging editor groups in a 2×2 grid and enlarging the active group when you want to focus.

> This manages **editor groups inside the VS Code window**. VS Code extensions cannot freely reposition or resize separate operating-system windows, so this does not manage windows from other applications.

## Commands

Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) and run:

- **Square Windows: Arrange Editor Groups in 2×2 Grid** — applies VS Code's built-in 2×2 editor layout.
- **Square Windows: Enlarge Active Editor Group** — gives the active editor group more space.
- **Square Windows: Restore Editor Group Sizes** — restores the editor group sizes after enlarging.
- **Square Windows: Toggle Active Group Size** — switches between enlarge and restore. Default shortcut: `Ctrl+Alt+Enter` (macOS: `Cmd+Alt+Enter`) while editing.

The layout commands work with VS Code's editor groups. Open or split editors as needed, then apply the grid layout. The extension does not move files or change their contents.

## Run from source

1. Open this folder in VS Code.
2. Press `F5` to launch an Extension Development Host.
3. In the new window, open the Command Palette and run one of the commands above.

## License

MIT. See [LICENSE](LICENSE).
