# 从命令行运行宏 (教程) {{win}}

批处理文件或任务计划程序可以启动 EmEditor 并运行宏。

```
EmEditor.exe /sp "C:\Test\list.txt" /mf "C:\Macros\convert.jsee"
```

- `/sp` 会独立启动 EmEditor，与已经打开的窗口分开。
- `/mf` 指定宏。宏会在文件打开后运行。

下面的宏更改文件并保存，然后关闭 EmEditor：

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll );
document.Save( document.FullName );
editor.ExecuteCommandByID( 4119 );   // 全部关闭
```

最后一行运行 [**全部关闭** 命令](../../cmd/file/exit_all)。如果没有这一行，EmEditor 的窗口会一直打开。

## 将值传递给宏

在批处理文件中设置环境变量：

```
set NEW_NAME=orange
EmEditor.exe /sp "C:\Test\list.txt" /mf "C:\Macros\convert.jsee"
```

宏使用 [`GetEnv` 方法](../shell/get_env)读取该变量：

```javascript
strNew = shell.GetEnv( "NEW_NAME" );
document.selection.Replace( "apple", strNew, eeReplaceAll );
```

## 注意

- 请不要在这类宏中使用 `alert`、`prompt` 或 `confirm`，因为宏会一直等待用户点击。
- 要向批处理文件报告问题，请使用 [`Stderr` 方法](../editor/stderr)。

有关所有选项，请参阅[使用命令行选项](../../howto/file/file_commandline)。
