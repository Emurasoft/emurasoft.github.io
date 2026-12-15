# Editor\_BatchFindInFiles

在指定位置的多个文件中搜索多个字符串。搜索文件列表将显示在当前窗口中。如果当前文档被修改，则会出现一条消息提示，要求将变更保存到当前文件。你能直接用该内联函数或明确地发送 [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 消息。

```cpp
BOOL Editor_BatchFindInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pBatchGrepInfo );
```

仅当在包含 plugin.h 之前定义了 `EE_STRICT` 时，此内联函数才可用。

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pBatchArray`

指针指向 [FIND\_REPLACE\_INFO 结构](../structure/find_replace_info) 的数组。

`pBatchGrepInfo`

指定指针指向 [BATCH\_GREP\_INFO 结构](../structure/batch_grep_info)。

## 返回值

如果用户中止，返回 FALSE，否则返回 TRUE。

## 支持版本

支持 EmEditor Professional 20.0 或之后的版本。
