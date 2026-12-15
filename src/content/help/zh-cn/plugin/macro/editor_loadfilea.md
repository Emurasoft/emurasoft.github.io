# Editor\_LoadFileA

把一个指定文件载入到 EmEditor 中。文件名称由一个 ANSI 字符串指定。你能直接用该内联函数或明确地发送
[EE\_LOAD\_FILEA](../message/ee_load_filea) 消息。

```cpp
BOOL Editor_LoadFileA( HWND hwnd, LOAD_FILE_INFO_EX* pLoadFileInfo, LPCSTR szFileName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pLoadFileInfo`

指针指向一个 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 结构。如果该参数为空 (NULL)，Editor\_LoadFileA 会通过属性中预设的方式打开一个文件。

`szFileName`

用字节指定一个完整路径文件名称。如果指定了一个不存在的文件，Editor\_LoadFileA 会失败。

## 返回值

如果命令被启用，返回值就不是零。如果命令没有被启用，返回值是零。
