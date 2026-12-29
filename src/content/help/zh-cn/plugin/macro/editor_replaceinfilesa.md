# Editor\_ReplaceInFilesA

在指定位置的多个文件中替换一个 ANSI 字符串。你能直接用该内联函数或明确地发送 [EE\_REPLACE\_IN\_FILESA 消息](../message/ee_replace_in_filesa)。

```cpp
BOOL Editor_ReplaceInFilesA( HWND hwnd, GREP_INFOA* pGrepInfo );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pGrepInfo`

指定一个指针指向 [GREP\_INFOA 结构](../structure/grep_infoa)。

## 返回值

如果成功，返回 TRUE；如果用户中止或发生错误，返回 FALSE。

## 支持版本

支持 EmEditor 4.02 或之后的版本。
