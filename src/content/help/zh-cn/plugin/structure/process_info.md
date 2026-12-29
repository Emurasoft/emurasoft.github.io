# PROCESS\_INFO

用于 [Editor\_OutputProcess](../macro/editor_outputprocess) 内联函数 ( [EE\_OUTPUT\_PROCESS](../message/ee_output_process) 消息) 中。

```cpp
typedef struct _PROCESS_INFO {
	size_t cbSize;
	LPCWSTR pszAppName;
	LPCWSTR pszCmdLine;
	LPCWSTR pszDir;
	UINT nFlags;
	UINT nCP;
} PROCESS_INFO;
```

## 字段

`cbSize`

必须是 sizeof( PROCESS\_INFO )。

`pszAppName`

指定要运行的程序。此字段可以为 NULL。

`pszCmdLine`

指定命令行。第一行之后的所有行都会被发送到程序的标准输入。如果指定了 FLAG\_STDIN，则指定要发送到正在运行的程序的标准输入的文本。

`pszDir`

指定程序的当前目录。此字段可以为 NULL。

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
| FLAG\_WAIT\_FINISHED | 程序结束之前不返回。如果同时指定 FLAG\_INSERT\_VIEW，则忽略此标志。 |
| FLAG\_CLOSE\_ON\_EXIT | 消息返回时关闭输出栏。 |
| FLAG\_ADD\_EOF | 在标准输入的末尾添加文件结束字符 (0x1A)。 |

`nCP`

指定程序输入和输出的代码页。0 表示系统 ANSI 代码页。
