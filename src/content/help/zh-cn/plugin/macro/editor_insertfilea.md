# Editor\_InsertFileA

在光标处插入指定文件内容。文件名用一个 ANSI 字符串指定。你能直接用该内联函数或明确地发送
[EE\_INSERT\_FILEA 消息](../message/ee_insert_filea)。

如果选择了文本，文件的内容会替换选区。

```cpp
BOOL Editor_InsertFileA( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCSTR
szFileName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`plfi`

指针指向一个 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 结构。如果该参数为空，Editor\_InsertFileA 会以当前配置的编码插入文件。

`szFileName`

指定一个完整路径的文件名称。如果指定了一个不存在的文件，Editor\_InsertFileA 会失败。

## 返回值

如果文件不存在，返回值是零。否则，即使 EmEditor 无法读取该文件，返回值通常也不是零。
