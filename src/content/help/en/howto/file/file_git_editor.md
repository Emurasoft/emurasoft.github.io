# To Use EmEditor as the Editor for Git {{win}}

When you run `git commit` without a message, Git opens an editor. You can make this EmEditor.

1. Open Command Prompt or PowerShell, and run this command:

```shell
git config --global core.editor "emeditor -sp"
```

2. To test it, run `git commit` in a repository that has changes to commit.
3. Type the message in EmEditor, save the file, and close EmEditor. Git then makes the commit.

`-sp` starts EmEditor as a separate process, so that Git waits until you close the window. It must be the first option.

## If EmEditor Does Not Start

EmEditor is not in the `PATH`. Use the full path instead, for example:

```shell
git config --global core.editor "'C:/Program Files/EmEditor/EmEditor.exe' -sp"
```

## See Also

- [To Use EmEditor as the Editor for Claude Code](file_claude_editor)
- [To Use CommitList Plug-in](../plugin/plugin_commit_list)
- [To Use Command Line Options](file_commandline)
