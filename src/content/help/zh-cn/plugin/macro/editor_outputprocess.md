# Editor\_OutputProcess

运行一个程序并将其输出重定向到输出栏或文档，或者将文本发送到正在运行的程序的标准输入。你能直接用该内联函数或明确地发送带有 [PROCESS\_INFO](../structure/process_info) 结构的 [EE\_OUTPUT\_PROCESS](../message/ee_output_process) 消息。

```cpp
BOOL Editor_OutputProcess( HWND hwnd, LPCWSTR pszAppName, LPCWSTR pszCmdLine, LPCWSTR pszDir, UINT nFlags, UINT nCP );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pszAppName`

指定要运行的程序。此参数可以为 NULL。

`pszCmdLine`

指定命令行。第一行之后的所有行都会被发送到该程序的标准输入。如果指定了 FLAG\_STDIN，则指定要发送到正在运行的程序的标准输入的文本。

`pszDir`

指定该程序的当前目录。此参数可以为 NULL。

`nFlags`

指定下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FOCUS\_OUTPUT | 将键盘焦点设置到输出栏。 |
| FLAG\_CLEAR\_OUTPUT | 在程序启动之前清除输出栏的内容。 |
| FLAG\_INCLUDE\_STDERR | 包括标准错误输出。 |
| FLAG\_INSERT\_VIEW | 将输出插入到文档的光标位置，而不是输出栏。 |
| FLAG\_KEEP\_DEST\_RETURN\_TYPE | 与 FLAG\_INSERT\_VIEW 一起使用时，将输出的换行符转换为文档的换行符类型。 |
| FLAG\_STDIN | 不启动程序。将 `pszCmdLine` 发送到已在运行的程序的标准输入。 |
| FLAG\_WAIT\_FINISHED | 直到程序结束才返回。如果同时指定 FLAG\_INSERT\_VIEW，则忽略此标志。 |
| FLAG\_CLOSE\_ON\_EXIT | 函数返回时关闭输出栏。 |
| FLAG\_ADD\_EOF | 在标准输入的末尾添加文件结束字符 (0x1A)。 |

`nCP`

指定程序输入和输出的代码页。0 表示系统 ANSI 代码页。

## 返回值

如果程序已启动，返回值不是零。如果指定了 FLAG\_STDIN，当文本被发送到正在运行的程序时，返回值不是零。否则，返回值是零。如果之前启动的程序仍在运行并且未指定 FLAG\_STDIN，EmEditor 会先终止该程序，如果启用了提示，则会先询问用户；如果用户取消，返回值是零。

## 示例

下面的示例运行一个命令，并在输出栏中显示其输出。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OutputString( hwndView, NULL, FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
	Editor_OutputProcess( hwndView, NULL, L"cmd.exe /c ver", NULL, FLAG_WAIT_FINISHED | FLAG_INCLUDE_STDERR, GetOEMCP() );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
