# 将 EmEditor 用作 Git 的编辑器 {{win}}

运行 `git commit` 时，如果没有指定提交消息，Git 会打开编辑器。你可以将 EmEditor 设为这个编辑器。

1. 打开命令提示符或 PowerShell，然后运行以下命令：

```shell
git config --global core.editor "emeditor -sp"
```

2. 要进行测试，请在有待提交更改的仓库中运行 `git commit`。
3. 在 EmEditor 中输入提交消息，保存文件，然后关闭 EmEditor。之后，Git 会完成提交。

`-sp` 会将 EmEditor 作为单独的进程启动，这样 Git 会一直等待，直到你关闭窗口。它必须是第一个选项。

## 如果 EmEditor 没有启动

这是因为 EmEditor 不在 `PATH` 中。请改用完整路径，例如：

```shell
git config --global core.editor "'C:/Program Files/EmEditor/EmEditor.exe' -sp"
```

## 另请参阅

- [将 EmEditor 用作 Claude Code 的编辑器](file_claude_editor)
- [使用提交列表插件](../plugin/plugin_commit_list)
- [使用命令行选项](file_commandline)
