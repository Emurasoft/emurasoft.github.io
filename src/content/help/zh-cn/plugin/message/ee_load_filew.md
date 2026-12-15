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

指针指向一个 [LOAD\_FILE\_INFO\_EX 或 LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) 结构。LOAD\_FILE\_INFO\_EX\_V2 还指定初始光标位置。如果该参数为空 (NULL)，EE\_LOAD\_FILEW 会通过属性中预设的方式打开一个文件。`cbSize` 成员必须至少为 sizeof(LOAD\_FILE\_INFO\_EX)；如果小于该值，则不打开文件，返回值为零。

`szFileName`

指定一个完整路径文件名称。如果指定了一个不存在的文件，EE\_LOAD\_FILEW 会失败。

## 返回值

如果文件成功打开，返回值就不是零。如果文件无法打开，返回值是零。
