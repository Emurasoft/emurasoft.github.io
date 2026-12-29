# EE\_LOAD\_FILEW

把一个指定文件载入到 EmEditor 中。文件名称由一个 Unicode 字符串指定。你能明确地发送该消息或用
[Editor\_LoadFileW](../macro/editor_loadfilew) 内联函数。

```cpp
EE_LOAD_FILEW
wParam = (WPARAM) (LOAD_FILE_INFO_EX*) pLoadFileInfo;
lParam = (LPARAM) (LPCWSTR) szFileName;
```

## 参数

`pLoadFileInfo`

指针指向一个 [LOAD\_FILE\_INFO\_EX 或 LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) 结构。LOAD\_FILE\_INFO\_EX\_V2 还指定初始光标位置。如果该参数为空 (NULL)，EE\_LOAD\_FILEW 会使用配置的设置，并且该文件会取代活动文档。`cbSize` 成员必须至少为 sizeof(LOAD\_FILE\_INFO\_EX)；如果小于该值，则不打开文件，返回值为零。

`szFileName`

指定一个完整路径文件名称。如果该文件不存在，EmEditor 会以此名称创建一个空文件。如果 `pLoadFileInfo` 不是 NULL，EmEditor 会先询问用户；如果用户取消，EE\_LOAD\_FILEW 会失败。如果你不希望这样，请先检查该文件是否存在。

## 返回值

如果文件成功打开，返回值就不是零。如果文件无法打开，返回值是零。

如果 `pLoadFileInfo` 是 NULL 并且该文件已经打开，EmEditor 会激活其文档，但返回值是零。
