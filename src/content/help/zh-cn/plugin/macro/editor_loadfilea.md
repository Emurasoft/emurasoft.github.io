# Editor\_LoadFileA

把一个指定文件载入到 EmEditor 中。文件名称由一个 ANSI 字符串指定。你能直接用该内联函数或明确地发送
[EE\_LOAD\_FILEA](../message/ee_load_filea) 消息。

```cpp
BOOL Editor_LoadFileA( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCSTR szFileName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`plfi`

指针指向一个 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 结构。如果该参数为空 (NULL)，Editor\_LoadFileA 会使用配置的设置，并且该文件会取代活动文档。

`szFileName`

用 ANSI 字符串指定包含完整路径的文件名。如果该文件不存在，EmEditor 会以此名称创建一个空文件。如果 `plfi` 不是 NULL，EmEditor 会先询问用户；如果用户取消，Editor\_LoadFileA 会失败。如果你不希望这样，请先检查该文件是否存在。

## 返回值

如果文件成功打开，返回值就不是零。如果文件无法打开，返回值是零。

如果 `plfi` 是 NULL 并且该文件已经打开，EmEditor 会激活其文档，但返回值是零。
