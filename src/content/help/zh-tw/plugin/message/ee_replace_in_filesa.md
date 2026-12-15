# EE\_REPLACE\_IN\_FILESA

在指定路徑的多個檔案中替換一個 ANSI 字符串。您能明確地發送該消息或用
[Editor\_ReplaceInFilesA](../macro/editor_replaceinfilesa) 內嵌函式。

```cpp
EE_REPLACE_IN_FILESA
wParam = 0;
lParam = (LPARAM) (GREP_INFOA*) pGrepInfo;
```

## 參數

`pGrepInfo`

指定一個指針指向 [GREP\_INFOA 結構](../structure/grep_infoa)。

## 返回值

返回 FALSE 如果用戶中止，不然，返回 TRUE。

## 支持版本

支持 EmEditor 4.02 或之後的版本。
