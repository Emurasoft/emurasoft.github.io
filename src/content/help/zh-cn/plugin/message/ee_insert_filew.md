# EE\_INSERT\_FILEW

在光标处插入指定文件内容。文件名用一个 Unicode 字符串指定。你能明确地发送该消息或用
[Editor\_InsertFileW](../macro/editor_insertfilew) 内联函数。

如果选择了文本，文件的内容会替换选区。

```cpp
EE_INSERT_FILEW
wParam = (WPARAM) (LOAD_FILE_INFO_EX*) pLoadFileInfo;
lParam = (LPARAM) (LPCWSTR) szFileName;
```

## 参数

`pLoadFileInfo`

指针指向一个 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 结构。如果该参数为空，EE\_INSERT\_FILEW 会以当前配置的编码插入该文件。

`szFileName`

指定一个完整路径文件名称。如果指定了一个不存在的文件，EE\_INSERT\_FILEW 会失败。

## 返回值

如果文件不存在，返回值是零。否则，即使 EmEditor 无法读取该文件，返回值通常也不是零。
