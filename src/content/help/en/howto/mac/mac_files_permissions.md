# Files, Folders, and Permissions on a Mac

EmEditor for Mac runs in the App Sandbox of macOS. It can read and write only the files and folders that you gave it. This page describes when EmEditor asks for a folder, and how EmEditor works with the Finder and with external tools.

## Files

A file that you open is one you gave to EmEditor, and no question is asked:

- **Open** on the **File** menu, and the list of recent files
- A file dragged to an EmEditor window or to the EmEditor icon in the Dock
- **Open With** > **EmEditor** in the Finder
- The [`emeditor` command](mac_commandline) in Terminal

## When EmEditor asks for a folder

Some features need a whole folder. The first time, EmEditor shows a dialog with the folder and the **Grant Access** button. Click **Grant Access** to allow the folder and everything in it. EmEditor remembers the folder, also after you quit, and does not ask again.

EmEditor asks for a folder in these cases:

- **Find in Files** and **Replace in Files**: the folder to search
- The [**Sync** page](../../dlg/customize/sync/index): the sync folder
- The Projects plug-in: the folder of a solution or a project
- The Explorer plug-in: the folder to show
- The CommitList plug-in: the folder of the repository, and your home folder for your Git settings
- Markdown and HTML preview: the folder of the images of the document
- `.editorconfig` files: the folder of the project that holds them
- **Import and Export**: the folder of the settings of EmEditor for Windows
- An external tool that opens a folder, such as Terminal

### Backups

EmEditor cannot write a backup file next to the original file unless it has access to the folder. Backups go to the folder that you select on the [**Backup** page](../../dlg/properties/backup/index) of Configuration Properties, or, if EmEditor cannot write there, to the `Backups` folder of its [settings folder](mac_settings).

## The Finder

- **Services.** The shortcut menu of a file in the Finder has **Edit in EmEditor**. The shortcut menu of a folder has **Find in Files with EmEditor**, which opens the **Find in Files** dialog box with the folder. These replace the File Explorer context menu of EmEditor for Windows.
- **File types.** EmEditor opens its own file types when you double-click them: macros (`.jsee`), workspaces (`.eeWorkspace`), and solutions of the Projects plug-in (`.eesln`).
- **Default app.** To open a type of file with EmEditor by default, select a file in the Finder, select **Get Info** on the **File** menu, select **EmEditor** under **Open with**, and click **Change All**. The **Associate with EmEditor** button of EmEditor for Windows is not available.

## External tools

[External tools](../customize/tools_external) work as on Windows. The default tools are Safari, Finder, Terminal, and **Associated Program**.

An app, a document, or a web address is opened by macOS. A command-line program, however, runs inside the sandbox of EmEditor at first: only the programs of macOS can run, and only with the files that EmEditor may read. Programs such as `python3` or `git` that you installed are not available there.

To run tools with your own rights, save the helper script once:

1. Run an external tool that is a program, or click **Helper Script** in the **Customize Tools** dialog box.
2. Click **Save Helper Script**.
3. In the dialog that appears, do not change the folder or the name (`EmEditorTool.sh`), and click **Save Helper Script**.

After that, all programs of external tools run through the script, outside the sandbox. If **Use current environment variables** is selected in the properties of a tool, the tool runs through your login shell, so the programs on your `PATH` are found. To run tools in the sandbox again, click **Helper Script** in the **Customize Tools** dialog box, click **Show in Finder**, and move the script to the Trash.

If you click **Run in the Sandbox** instead, EmEditor does not ask again.

## MCP server

The command that starts the [EmEditor MCP server](../mcp/index#mcp-command) is inside the app (EmEditor for Mac v26.5.1 or later):

```text
/Applications/EmEditor.app/Contents/MacOS/EmEditor /mcp
```

An AI app that uses the MCP server can open only the files that EmEditor may open, and can search only the folders that you granted.
