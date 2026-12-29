# EE\_OUTPUT\_PROCESS

运行一个程序并把它的输出重定向到输出栏或文档中，或者把文本发送到正在运行的程序的标准输入。你能明确地发送该消息或用 [Editor\_OutputProcess](../macro/editor_outputprocess) 内联函数。

```cpp
EE_OUTPUT_PROCESS
wParam = 0;
lParam = (LPARAM) (PROCESS_INFO*) pProcessInfo;
```

## 参数

`pProcessInfo`

指针指向指定程序、命令行、当前目录、标志和代码页的 [PROCESS\_INFO](../structure/process_info) 结构。`cbSize` 成员必须设置为 `sizeof(PROCESS_INFO)`。

`pszCmdLine` 的第一行是命令行。第一行之后的所有行都会被发送到程序的标准输入。

`nFlags` 可以是下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FOCUS\_OUTPUT | 把键盘焦点设置到输出栏上。 |
| FLAG\_CLEAR\_OUTPUT | 在程序启动之前清除输出栏中的内容。 |
| FLAG\_INCLUDE\_STDERR | 包括标准错误输出。 |
| FLAG\_INSERT\_VIEW | 把输出插入到文档的光标位置处，而不是输出栏中。 |
| FLAG\_KEEP\_DEST\_RETURN\_TYPE | 与 FLAG\_INSERT\_VIEW 一起使用时，把输出的换行转换为文档的换行方式。 |
| FLAG\_STDIN | 不启动程序。把 `pszCmdLine` 发送到已经在运行的程序的标准输入。 |
| FLAG\_WAIT\_FINISHED | 直到程序结束才返回。如果同时指定 FLAG\_INSERT\_VIEW，则忽略此标志。 |
| FLAG\_CLOSE\_ON\_EXIT | 消息返回时关闭输出栏。 |
| FLAG\_ADD\_EOF | 在标准输入的末尾添加文件结束字符 (0x1A)。 |

`nCP` 指定程序的输入和输出的代码页。0 表示系统的 ANSI 代码页。

## 返回值

如果程序已启动，返回值不是零。如果指定了 FLAG\_STDIN，当文本被发送到正在运行的程序时，返回值不是零。否则，返回值是零。如果之前启动的程序仍在运行并且没有指定 FLAG\_STDIN，EmEditor 会先终止该程序（如果启用了提示，会先询问用户）；如果用户取消，返回值是零。
