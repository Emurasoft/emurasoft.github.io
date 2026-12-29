# Editor\_FindInFilesW

在指定路径的多个文件中搜索一个 Unicode 字符串。被搜索的文件列表会显示在当前窗口内。如果当前文档被修改，EmEditor 会显示是否将更改保存到当前文件的提示消息框。此内联函数已过时。较新的插件应改用 [Editor\_FindInFiles 内联函数](editor_findinfiles)。你能直接用该内联函数或明确地发送
[EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 消息。

如果指定了 FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER，则不会更改当前文档。

```cpp
BOOL Editor_FindInFilesW( HWND hwnd, GREP_INFOW* pGrepInfo );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pGrepInfo`

指定一个指针指向 [GREP\_INFOW 结构](../structure/grep_infow)。

## 返回值

如果成功，返回 TRUE；如果用户中止或发生错误，返回 FALSE。

## 支持版本

支持 EmEditor 4.02 或之后的版本。
