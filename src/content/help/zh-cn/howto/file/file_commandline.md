# 使用命令行选项

命令行选项能在「开始」菜单中的“运行”对话框中或一个命令提示符窗口中被指定。在 Mac 上，相同的选项用于终端中的 `emeditor` 命令；请参阅[在终端中使用 emeditor 命令](../mac/mac_commandline)。

## 语法

### 打开一个或多个文件

```
[/sp] "File1" "File2" "File3" ... [/r] [/fh] [/nr] [/l LineNumber] [/cl ColumnNumber] [/tail] [/cp encoding] [/c "Config"] [/mf "MacroPath"]
```

### 新建一个文件

```
[/sp] [/cd] [/c "Config"] [/mf "MacroPath"]
```

### 新建一个文件并粘贴

```
[/sp] /i [/cd] [/c "Config"] [/mf "MacroPath"]
```

### 新建一个文件并粘贴为引用文本

```
[/sp] /iq [/cd] [/c "Config"] [/mf "MacroPath"]
```

### 新建一个文件，粘贴为引用文本并换行

```
[/sp] /iqr [/cd] [/c "Config"] [/mf "MacroPath"]
```

### 显示托盘图标

```
/ti
```

### 打印一个文件

```
[/sp] "File" /p [/nr] [/cp encoding]
```

### 比较两个文件

```
/cmp "File1" "File2"
```

### 转换一个文件编码

```
[/sp] "SrcFile" [/nr] [/cp EncodingToOpen] [/c "Config"] /cps EncodingToSave [/ss+] [/scrlf] /sa "DestFile"
```

如果不用 Unicode 签名（BOM）保存，请用 /ss- 而不是 /ss+。/cps 和 /sa 都是必需的；如果没有指定，文件只会被打开而不会被转换。一次只能转换一个文件。

### 显示“在文件中查找”对话框

```
/fd
```

### 显示“在文件中替换”对话框

```
/rd
```

### 在文件中查找

```
/fc "FindWhat" [/fr] [/fw] [/x] [/fn] [/fu "FilesToIgnore"] [/cp encoding] "path"
```

要进行不区分大小写的搜索，请用 /fi 而不是 /fc。

### 在文件中替换

```
/fc "FindWhat" [/fr] [/fw] [/x] [/ko] [/fu "FilesToIgnore"] [/cp encoding] "path" /rw "ReplaceWith" [/bk "BackupFolder"]
```

要进行不区分大小写的搜索，请用 /fi 而不是 /fc。/ko 和 /bk 不能同时被指定。

### 打开一个文件并替换

```
"File" /rc "FindWhat" [/fw] [/x] [/cp encoding] /rw "ReplaceWith"
```

当执行“在文件中替换”命令时，该命令被内部调用。要进行不区分大小的搜索，用 /ri 而不是 /rc。

### 还原工作区

```
/ws
```

托盘图标和跳转列表使用该命令来还原工作区。

### 保存工作区

```
/wss
```

托盘图标和跳转列表使用该命令来保存工作区。

### 用 EmEditor 抓取文本

```
/eh
```

该命令从托盘图标上被调用，当按下在“自定义托盘图标”对话框中定义的用 EmEditor 抓取文本的快捷键时。

### 显示“帮助”

```
/?
```

## 选项 {#commandline-options}

|     |     |
| --- | --- |
| `/?` | 显示“帮助”。 |
| `/act` | 如果 EmEditor 已经在运行，则激活它；否则启动 EmEditor。`/act` 必须是第一个选项。如果 EmEditor 已经在运行，命令行的其余部分将被忽略。 |
| `/bk "BackupFolder"` | 指定一个备份文件夹当在文件中替换时。 |
| `/c "Config"` | 设定配置。 |
| `/ca` | 关闭所有文档。 |
| `/car` | 关闭所有文档；如果启用了“高速启动”选项，也关闭隐藏的窗口。 |
| `/cd` | 在“打开”文本框中把当前目录设为默认文件夹。 |
| `/cjl` | 自定义跳转列表。 |
| `/cl ColumnNumber` | 逻辑列号。负数表示从行尾开始的字符数。 |
| `/clw` | 清除工作区。 |
| `/cmp` | 比较两个文件。必须正好指定两个文件。 |
| `/cp Encoding` | 设定一个用来打开的编码。一个编码可以是 [编码常数](../../macro/const/const_encoding) 之一。可以指定带有下列数值的组合。<br><table><tr><td>`131072`</td><td>检测 Unicode 签名 (BOM)。</td></tr><tr><td>`262144`</td><td>检测 UTF-8。</td></tr><tr><td>`524288`</td><td>检测 HTML/XML 字符集。</td></tr><tr><td>`1048576`</td><td>检测所有编码。</td></tr></table> |
| `/cps Encoding` | 设定用来保存的编码。与 /sa 一起使用。编码可以是[编码常数](../../macro/const/const_encoding)之一。 |
| `/csv "CSVName"` | 设置初始 CSV 模式，禁用 CSV 检测。 _CSVName_ 可以是 CSV 格式的名称或索引号。如果指定为 0，则使用普通模式。 |
| `/di "Folder"` | 指定工作文件夹当创建一个新文档时。EmEditor 内部使用。 |
| `/eh` | 抓取文本块内容。 |
| `/eesln "SolutionFile"` | 在项目插件中打开解决方案文件。{{pro}} |
| `/extla Lines` | 在文件中查找时，指定在匹配行以上额外显示的行数。请参阅[“提取选项”对话框](../../dlg/extract_options/index)。 |
| `/extlb Lines` | 在文件中查找时，指定在匹配行以下额外显示的行数。 |
| `/extsep "Separator"` | 指定与 /extla 和 /extlb 一起使用的分隔符。 |
| `/fast` | 即使文件小于 **自定义** 对话框中 [**快速查看** 页面](../../dlg/customize/fast_view/index) 上的 **启用快速查看模式的最小文件大小**，也以[快速查看模式](file_fast_view)打开文件。 |
| `/fc "FindWhat"` | 在文件中查找（区分大小写）。 |
| `/fcrlf` | 区别 CR 和 LF。与 /fc、/fi、/rc 或 /ri 一起使用。 |
| `/fd` | 显示 [**在文件中查找** 对话框](../../dlg/find_in_files/index)。 |
| `/ff "FindWhat"` | 直接在打开的文档中查找一个字符串。可以与 /mc 以及 /x 或 /xnr 联合使用。/fw 不起作用。 |
| `/ffmaxmd yyyy-mm-dd` | 在文件中查找或替换时，仅处理在此日期或之前修改的文件。请在文件路径之后指定。 |
| `/ffminmd yyyy-mm-dd` | 在文件中查找或替换时，仅处理在此日期或之后修改的文件。请在文件路径之后指定。 |
| `/fi "FindWhat"` | 在文件中查找（不区分大小写）。 |
| `/fh` | 高亮被搜索的字符串。 |
| `/fhf` | 用上次搜索的字符串筛选。 |
| `/fn` | 仅显示文件名称当在文件中查找时。 |
| `/fn2` | 在文件中查找时仅显示匹配的行。 |
| `/fn3` | 在文件中查找时仅显示匹配的字符串。 |
| `/fn4` | 在文件中查找时显示文件名、行和匹配的字符串。 |
| `/fn5` | 在文件中查找时显示文件名和匹配的字符串。 |
| `/fn6` | 在文件中查找时显示文件名、行和匹配的行。过长的行将被截断。 |
| `/fu "FilesToIgnore"` | 忽略下列文件或文件夹名称。 |
| `/fr` | 在子文件夹中搜索当进行在文件中查找时（与/fc 或 /fi 一起用）。 |
| `/fw` | 仅搜索单词 |
| `/fzy` | 使用[模糊匹配](../../dlg/fuzzy_options/index)。与 /fc、/fi、/rc 或 /ri 一起使用。 |
| `/gcf` | 在文件中查找时，计算结果中的常用字符串。与 /fn2 或 /fn3 一起使用。如果指定了 /uob，则不起作用。 |
| `/gib` | 在文件中查找或替换时忽略二进制文件。 |
| `/hide` | 当启用“高速启动”选项时，将 EmEditor 作为隐藏的窗口运行。{{pro}} |
| `/i` | 从剪贴板上粘贴一个文本字符串。 |
| `/ims` | 将文件作为无标题的新文档打开，并删除该文件。托盘图标的[**显示最后一条消息** 命令](../../cmd/view/show_last_message)使用此选项。 |
| `/ipi` | 刷新插件列表。从插件安装程序中使用。 |
| `/iq` | 从剪贴板上粘贴一个文本字符串为引用文本。 |
| `/iqr` | 从剪贴板上粘贴一个文本字符串为引用文本并换行。 |
| `/ko` | 保持修改的文件打开当在文件中替换时。 |
| `/l LineNumber` | 把光标移到逻辑行的行号处。负数表示从文件底部开始的行数。 |
| `/layout "Layout"` | 使用指定的布局。 |
| `/max limit` | 当匹配数达到此数量时停止在文件中查找或替换。 |
| `/mc` | 符合大小写当 /ff 被用来查找一个字符串时。 |
| `/mcp` | 运行 [EmEditor MCP 服务器](../mcp/index)，让 AI 应用能够操作 EmEditor。`/mcp` 必须是第一个选项。详细信息请参见示例。{{pro}} |
| `/mf` | 指定一个要运行的宏文件。{{pro}} |
| `/n` | 总是作为一个新文件开始。 |
| `/ncp` | 隐藏 "指定的文件不存在。要打开一个新文件吗？" 的提示消息当一个指定的文件无法找到时。<br> 此选项不适用于从工作区恢复文件。 |
| `/ne` | 指定禁用由事件触发的宏。 |
| `/ng` | 总是创建一个新的群组窗口。 |
| `/notmp` | 不使用基于磁盘的模式打开文件。 |
| `/nr` | 不添加文件路径到最近文件列表中。 |
| `/od` | 显示“打开”对话框来选择要打开的文件。 |
| `/ol "licenseFilePath"` | 使用[离线授权](../offline_registration/index)来注册 EmEditor。`licenseFilePath` 是授权文件的路径。对于桌面安装，授权信息写入 `HKEY_CURRENT_USER`；对于便携版本，授权信息写入 `eeCommon.ini`。 |
| `/ola "licenseFilePath"` | 使用[离线授权](../offline_registration/index)来注册 EmEditor。 `licenseFilePath` 是授权文件的路径。授权信息写入 `HKEY_LOCAL_MACHINE`，这需要管理员权限。 |
| `/p` | 打印文件。一次只能打印一个文件。 |
| `/pos left top right bottom` | 用四个整数指定窗口位置（左，顶，右，底）。 |
| `/r` | 只读模式。 |
| `/rboost` | 在文件中查找或替换时，使用 Boost.Regex 作为正则表达式引擎。与 /x 一起使用。 |
| `/rc "FindWhat"` | 在打开的文件中替换（区分大小写）。与 /rw 一起使用。 |
| `/rd` | 显示 [**在文件中替换** 对话框](../../dlg/replace_in_files/index)。 |
| `/regemail "email"` | 指定用于注册的注册电子邮件地址。 |
| `/register` | 按计算机注册 EmEditor。详细信息请参见示例。 |
| `/registerrenew` | 续订按计算机的注册及其设备令牌。详细信息请参见示例。 |
| `/regkey "regKey"` | 指定用于注册的注册密钥。 |
| `/reglabel "label"` | 指定用于注册的设备标签。 |
| `/regname "name"` | 指定用于注册的许可用户名。 |
| `/rh` | 把 HTML 文件打开为只读。内部使用。 |
| `/ri "FindWhat"` | 在打开的文件中替换（不区分大小写）。与 /rw 一起使用。 |
| `/ronigmo` | 在文件中查找或替换时，使用 Onigmo 作为正则表达式引擎。与 /x 一起使用。 |
| `/rr` | 在文件夹中以递归方式打开文件。 |
| `/rw` | 指定要用来替换的字符串。 |
| `/sa "DestFile"` | 指定转换编码后要保存为的文件名称。与 /cps 一起使用。一次只能转换一个文件。 |
| `/sca` | 保存并关闭所有打开的文档。 |
| `/scrlf` | 在转换编码后用 CR+LF 作为换行方式来保存文件。与 /cps 和 /sa 一起使用。 |
| `/scr` | 在转换编码后用仅 CR 作为换行方式来保存文件。与 /cps 和 /sa 一起使用。 |
| `/slf` | 在转换编码后用仅 LF 作为换行方式来保存文件。与 /cps 和 /sa 一起使用。 |
| `/sp` | 指定运行一个独立于其他 EmEditor 窗口的新进程。`/sp` 必须是第一个选项，否则将被忽略。当另一个应用程序需要启动新的 EmEditor 窗口，并通过监控进程终止来检测文件修改时，此选项很有用。但是，如果指定此选项，包括标签操作在内的一些功能将被禁用，并且不在支持范围内。 |
| `/ss+` | 在转换编码后保存带有 Unicode 签名 (BOM) 的文件。与 /cps 和 /sa 一起使用。 |
| `/ss-` | 在转换编码后保存不带 Unicode 签名 (BOM) 的文件。与 /cps 和 /sa 一起使用。 |
| `/tail` | 以[快速查看模式](file_fast_view)打开文件，并把光标移到文件的最后一行，与 `/fast /l -1` 相同。即使仍在为行的位置建立索引，也会立即显示文件的末尾。如果指定了 `/tail`，将忽略 `/l`。可以用 `/cl` 指定列号。 |
| `/ti` | 显示托盘图标。 |
| `/unregister` | 按计算机和按用户取消注册 EmEditor。详细信息请参见示例。 |
| `/uob` | 用输出栏来显示在文件中查找的结果。 |
| `/usetmp` | 无论文件大小，都使用基于磁盘的模式打开文件。 |
| `/x` | 用正则表达式查找或在文件中查找。 |
| `/xnr` | 使用数字范围表达式在文件中查找或查找。 |
| `/ws` | 还原工作区。 |
| `/wsf "WorkspaceFile"` | 还原指定的工作区。 |
| `/wss` | 保存当前虚拟桌面的工作区。 |
| `/wsse` | 保存所有虚拟桌面的工作区。 |
| `/wssef "WorkspaceFile"` | 将所有虚拟桌面的工作区保存到指定的文件。 |
| `/wssf "WorkspaceFile"` | 将当前虚拟桌面的工作区保存到指定的文件。 |

## 示例

### `/rr`

```
/rr *.htm
```

打开所有 .htm 文件包括所有子文件夹。

### `/p`

```
/p "filename"
```

打印 filename 文件。

### `/r`

```
/r "filename"
```

用只读模式打开该文件。

### `/c`

```
/c "Text" "filename"
```

用 Text 配置（默认配置）打开 filename 文件。

### `/l`

```
/l 123 "filename"
```

打开 filename 文件，跳到第 123 行并显示。

```
/l -1 "filename"
```

打开 filename 文件，跳到最后一行并显示。

```
/tail "filename"
```

以快速查看模式打开 filename 文件，跳到最后一行并显示。即使仍在为行的位置建立索引，也会立即显示文件的末尾。

### `/ff`

```
/ff "what" /mc "filename"
```

打开 filename 文件，并区分大小写查找 what。

```
/fh
```

高亮最后一次搜索的字符串。

### `/ti`

```
/ti
```

作为一个托盘图标打开。

### `/fi`

```
/fi "ABC" "c:\Temp\*.txt"
```

在 c:\\Temp 文件夹中从所有扩展名为 .txt 的文件中搜索字符串 ABC，并忽略大小写。

```
/fi "abc" /fr /fw /fn /fu "_*;*.bak" /cp 65536 "c:\test\*.htm;*.txt"
```

在 c:\\test 文件夹中从所有扩展名为 .htm 以及 .txt 的文件中搜索字符串 abc，并忽略大小写。另外，该命令的附加条件有搜索子文件夹，只搜索字词，仅显示文件名，忽略文件或文件夹名称与 "\_\*;\*.bak" 匹配，并使用系统默认编码。

### `/fc`

```
/fc "[a-e]" /fr /x /fu "_*;*.bak" /cp 65536 "c:\test\*.htm;*.txt"
```

在 c:\\test 文件夹中从所有扩展名为 .htm 以及 .txt 的文件中搜索与正则表达式 \[a-e\] 匹配的文本，并且大小写需符合。另外，该命令的附加条件有搜索子文件夹，忽略文件或文件夹名称与 "\_\*;\*.bak" 匹配，并使用系统默认编码。

```
"c:\test\utf16.txt" /cp 65537 /cps 65001 /ss- /sa "c:\test\utf8.txt" /scrlf
```

不用 Unicode 签名，把一个 UTF-16LE 文件，c:\\test\\utf16.txt，转换为 UTF-8，并保存为 c:\\test\\utf8.txt。换行方式被转换为 CR+LF。

### `/layout`

```
/layout "焦点模式"
```

使用“焦点模式”布局。

### `/mcp`

```
/mcp
```

AI 应用运行此命令来连接 EmEditor。此命令不会打开 EmEditor 窗口，也不适合在命令提示符窗口中直接输入使用。

要将服务器添加到 AI 应用，请选择 STDIO 类型，将命令设为 `EmEditor.exe` 的完整路径，并将参数设为 `/mcp`。对于 Microsoft Store、`.appinstaller` 和 `.msix` 版本，请将命令设为 `%LOCALAPPDATA%\Microsoft\WindowsApps\emeditor.exe`。

在 Mac 上，请将命令设为 `/Applications/EmEditor.app/Contents/MacOS/EmEditor`。这需要 EmEditor for Mac v26.5.1 或更高版本。

必须在 EmEditor 中打开 **启用 AI** 和 **启用 MCP 服务器**。请参阅 [EmEditor MCP 服务器](../mcp/index)。

### `/register`

```
/register /regname "Your Name" /regkey "Registration Key" /reglabel "Device label" /regemail "example@example.com"
```

该命令会按计算机注册 EmEditor。这样同一台 Windows 计算机上的所有用户都可以使用同一个许可证。要只为当前用户注册，请使用[“注册产品”对话框](../../dlg/regist/index)。

对于便携版和商店版安装，该命令会返回错误，因为它们无法修改本地计算机的注册表项。当另一个 EmEditor.exe 进程正在运行时，不能使用该命令。

`/register` 命令需要 `/regname`、`/regkey` 和 `/regemail` 参数。`/reglabel` 可以省略。注册名称不会发送到服务，但会为计算机上的所有用户保存在注册表中。有关注册字段的详细信息，请参见[“注册产品”对话框](../../dlg/regist/index)。

该命令会调用 `support.emeditor.com` 上的 API 来注册 EmEditor。如果 EmEditor 已经注册，则在新的注册成功后，以前的设备会被取消注册；如果授权已达到设备数量上限，则会先取消注册以前的设备。最后，该命令会显示 UAC 提示，以便将设备数据保存到 `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common`。

如果注册过程中发生错误，该命令会将错误消息写入 stderr。无论上次尝试的结果如何，你都可以使用同一个注册密钥再次运行该命令，因为使用同一个注册密钥多次运行此命令最多只会创建一个已注册的设备。

按计算机的注册有效期为一年，或直到设备被取消注册为止。请在到期之前使用 `/registerrenew` 续订。

### `/registerrenew`

```
/registerrenew
```

该命令会续订由 `/register` 创建的按计算机的注册。它不带任何参数。它不能与 `/register` 或 `/unregister` 一起使用，并且当另一个 EmEditor.exe 进程正在运行时不能使用。

EmEditor 会自动续订按用户的注册，但按计算机的注册需要写入 `HKLM`，因此不会自动续订。运行 `/registerrenew` 时，EmEditor 会验证设备，获取新的设备令牌，然后显示 UAC 提示，以便将令牌保存到 `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common`。如果发生错误，该命令会将错误消息写入 stderr。

对于便携版和商店版安装，该命令会返回错误。如果计算机没有按计算机注册，它也会返回错误；请先使用 `/register` 注册。

### `/unregister`

```
/unregister
```

该命令会取消注册 EmEditor。它是 `/register` 的对应命令，不带任何参数。它不能与 `/register` 或 `/registerrenew` 一起使用。当另一个 EmEditor.exe 进程正在运行时，不能使用该命令。

该命令会在 `support.emeditor.com` 上取消为当前用户注册的设备和按计算机注册的设备，然后从注册表中删除注册数据。如果 EmEditor 是按计算机注册的，它会显示 UAC 提示，以便从 `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common` 中删除设备数据。它还会删除由 `/ol` 和 `/ola` 创建的离线授权项。与[“注册信息”对话框](../../dlg/registration_info/index)的 **取消注册** 按钮不同，该命令不会要求确认。

对于便携版和商店版安装，该命令会返回错误。如果发生错误，该命令会将错误消息写入 stderr。

## 提示

- 在文件中搜索的字符串必须跟在 /fc 或 /fi 之后。
- 如果不指定任何选项，所选的文件只会被打开。
- 如果 /c 没有被指定，并且与某个配置相关联的扩展名相同，那么会用该配置打开文件。
- 如果指定的是文件夹名称而不是文件名，EmEditor 会用“打开”对话框显示该文件夹。如果同时指定 /rr，则会打开该文件夹及其子文件夹中的所有文件。
- 文件名中可以使用通配符（\* 和 ?）。要包括子文件夹，请使用 /rr。
- /sp、/act 和 /mcp 必须是命令行中的第一个选项。
- 命令行选项区分大小写。例如 /r 无法被识别如果写作 /R 的话。
- 从命令行在文件中搜索时，除非指定 /x 或 /xnr，否则会使用转义序列。/ff 不使用转义序列。
- 可以使用连字符（-）代替斜线（/）。例如，可以使用 -sp 代替 /sp。
- 要将 EmEditor 设置为 Git 的默认文本编辑器，请打开 Git Bash 并键入：git config --global core.editor "emeditor.exe -sp"。
