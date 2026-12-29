# EE\_REPLACE\_IN\_FILESA

在指定路径的多个文件中替换一个 ANSI 字符串。你能明确地发送该消息或用
[Editor\_ReplaceInFilesA](../macro/editor_replaceinfilesa) 内联函数。

```cpp
EE_REPLACE_IN_FILESA
wParam = 0;
lParam = (LPARAM) (GREP_INFOA*) pGrepInfo;
```

## 参数

`pGrepInfo`

指定一个指针指向 [GREP\_INFOA 结构](../structure/grep_infoa)。

## 返回值

如果成功，返回 TRUE；如果用户中止或发生错误，返回 FALSE。

## 支持版本

支持 EmEditor 4.02 或之后的版本。
