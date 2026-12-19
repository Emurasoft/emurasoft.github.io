# 在终端中使用 emeditor 命令

EmEditor for Mac 附带 `emeditor` 命令，用于从终端在 EmEditor 中打开文件。它接受与 Windows 上的 `EmEditor.exe` 相同的选项，这些选项在[使用命令行选项](../file/file_commandline)中说明。

## 设置命令

1. 确保 EmEditor 位于 **应用程序** 文件夹中，并且你是从那里打开它的。
2. 选择 **EmEditor** 菜单上的 **安装命令行工具**。
3. 点击 **复制命令**，将命令粘贴到终端中并运行。终端会要求你输入密码。

该命令会在 `/usr/local/bin` 中创建一个指向 App 内 `emeditor` 命令的链接：

```text
sudo mkdir -p /usr/local/bin && sudo ln -sf '/Applications/EmEditor.app/Contents/Resources/bin/emeditor' /usr/local/bin/emeditor
```

如果 EmEditor 是从磁盘映像或从下载到的文件夹运行的，**安装命令行工具** 会要求你先将 EmEditor 移到 **应用程序** 文件夹。

## 使用命令

```text
emeditor [options] [file ...]
```

- 与在 Windows 上一样，选项以 `/` 或 `-` 开头：`emeditor /l 150 /cl 3 file.txt`。
- `emeditor -h` 显示选项。
- `--` 结束选项，这样文件名就可以以 `-` 开头。
- 不指定文件时，EmEditor 会来到最前面。
- 如果文件不存在，该命令会询问是否创建它。`/ncp` 会不经询问直接创建。

### 示例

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

## 在 Mac 上有效的选项

用途 | 选项
--|--
打开文件 | `/l`, `/cl`, `/r`, `/rh`, `/cp`, `/c`, `/csv`, `/fast`, `/tail`, `/nr`, `/ncp`, `/ng`, `/pos`, `/fh`, `/ims`, `/rr`, `/eesln`
新建文档、对话框 | `/n`, `/od`, `/i`, `/iq`, `/iqr`
关闭 | `/ca`, `/car`, `/sca`
比较 | `/cmp`
打印 | `/p`
转换并保存 | `/sa`, `/cps`, `/ss+`, `/ss-`, `/scrlf`, `/scr`, `/slf`
工作区 | `/ws`, `/wsf`, `/wss`, `/wsse`, `/wssf`, `/wssef`, `/clw`
在文件中查找、在文件中替换 | `/fi`, `/fc`, `/fr`, `/x`, `/fw`, `/fd`, `/max`, `/fu`, `/fn`, `/fn2` 至 `/fn6`, `/uob`, `/gcf`, `/gib`, `/ffminmd`, `/ffmaxmd`, `/extla`, `/extlb`, `/extsep`, `/rw`, `/bk`, `/ko`
在打开的文件中查找和替换 | `/ff`, `/mc`, `/ri`, `/rw`, `/rc`, `/fw`, `/x`
MCP 服务器 | `/mcp`

AI 应用使用 `/mcp` 启动 EmEditor MCP 服务器。这需要 EmEditor for Mac v26.5.1 或更高版本。请参阅 [EmEditor MCP 服务器](../mcp/index#mcp-command)。

## 与 Windows 的区别

- `/pos` 采用从主屏幕左上角算起的点数。
- `/p` 在默认打印机上打印，不显示打印面板。
- 第一次使用 `/fi` 或 `/fc` 搜索某个文件夹时，EmEditor 会要求你选择该文件夹。请参阅 [Mac 上的文件、文件夹和权限](mac_files_permissions)。
- 以下选项在 Mac 上无效：`/mf`（运行宏）、`/sp`（单独的进程）、`/act`、`/cd`、`/di`、`/layout`、`/hide`、`/ti`、`/eh`、`/ne`、`/fhf`、`/fzy`、`/xnr`，以及有关托盘图标、跳转列表和注册的选项（`/register`、`/regkey` 等）。
