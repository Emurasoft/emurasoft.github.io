# EE\_REPLACE\_IN\_FILESA

在指定路徑的多個檔案中取代一個 ANSI 字串。您能明確地傳送該訊息或用
[Editor\_ReplaceInFilesA](../macro/editor_replaceinfilesa) 內嵌函式。

```cpp
EE_REPLACE_IN_FILESA
wParam = 0;
lParam = (LPARAM) (GREP_INFOA*) pGrepInfo;
```

## 參數

`pGrepInfo`

指定一個指標指向 [GREP\_INFOA 結構](../structure/grep_infoa)。

## 返回值

如果成功，返回 TRUE。如果使用者中止或發生錯誤，返回 FALSE。

## 支援版本

支援 EmEditor 4.02 或之後的版本。
