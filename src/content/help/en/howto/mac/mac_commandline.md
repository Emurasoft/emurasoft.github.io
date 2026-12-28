# To Use the emeditor Command in Terminal

EmEditor for Mac comes with the `emeditor` command, which opens files in EmEditor from Terminal. It takes the same options as `EmEditor.exe` on Windows, which are described in [To Use Command Line Options](../file/file_commandline).

## To Set Up the Command

1. Make sure that EmEditor is in the **Applications** folder and that you opened it from there.
2. Select **Install Command Line Tool** on the **EmEditor** menu.
3. Click **Copy Command**, paste the command into Terminal, and run it. Terminal asks for your password.

The command makes a link to the `emeditor` command inside the app in `/usr/local/bin`:

```text
sudo mkdir -p /usr/local/bin && sudo ln -sf '/Applications/EmEditor.app/Contents/Resources/bin/emeditor' /usr/local/bin/emeditor
```

If EmEditor runs from the disk image or from the folder it was downloaded to, **Install Command Line Tool** asks you to move EmEditor to the **Applications** folder first.

## To Use the Command

```text
emeditor [options] [file ...]
```

- An option starts with `/` or `-`, as on Windows: `emeditor /l 150 /cl 3 file.txt`.
- `emeditor -h` shows the options.
- `--` ends the options, so that a file name can start with `-`.
- Without a file, EmEditor comes to the front.
- If a file does not exist, the command asks whether to create it. `/ncp` creates it without asking.

### Examples

```text
emeditor file.txt
emeditor /l 150 file.txt
emeditor /r /cp 932 file.txt
emeditor /cmp old.txt new.txt
emeditor /csv TSV data.txt
emeditor /fast huge.log
emeditor /fi needle /fr ~/src/*.txt
emeditor /cps 65001 /slf /sa out.txt in.txt
```

## Options That Work on a Mac

Purpose | Options
--|--
Open files | `/l`, `/cl`, `/r`, `/rh`, `/cp`, `/c`, `/csv`, `/fast`, `/tail`, `/nr`, `/ncp`, `/ng`, `/pos`, `/fh`, `/ims`, `/rr`, `/eesln`
New document, dialog boxes | `/n`, `/od`, `/i`, `/iq`, `/iqr`
Close | `/ca`, `/car`, `/sca`
Compare | `/cmp`
Print | `/p`
Convert and save | `/sa`, `/cps`, `/ss+`, `/ss-`, `/scrlf`, `/scr`, `/slf`
Workspaces | `/ws`, `/wsf`, `/wss`, `/wsse`, `/wssf`, `/wssef`, `/clw`
Find in Files, Replace in Files | `/fi`, `/fc`, `/fr`, `/x`, `/fw`, `/fd`, `/max`, `/fu`, `/fn`, `/fn2` to `/fn6`, `/uob`, `/gcf`, `/gib`, `/ffminmd`, `/ffmaxmd`, `/extla`, `/extlb`, `/extsep`, `/rw`, `/bk`, `/ko`
Find and replace in the opened files | `/ff`, `/mc`, `/ri`, `/rw`, `/rc`, `/fw`, `/x`
MCP server | `/mcp`

An AI app uses `/mcp` to start the EmEditor MCP server. It requires EmEditor for Mac v26.5.1 or later. See [EmEditor MCP Servers](../mcp/index#mcp-command).

## Differences from Windows

- `/pos` takes points from the top left corner of the main screen.
- `/p` prints on the default printer without showing the print panel.
- The first time you search a folder with `/fi` or `/fc`, EmEditor asks you to select the folder. See [Files, Folders, and Permissions on a Mac](mac_files_permissions).
- These options have no effect on a Mac: `/mf` (run a macro), `/sp` (separate process), `/act`, `/cd`, `/di`, `/layout`, `/hide`, `/ti`, `/eh`, `/ne`, `/fhf`, `/fzy`, `/xnr`, and the options about the tray icon, the Jump List, and the registration (`/register`, `/regkey`, and so on).
