# EE\_FIND\_IN\_FILESA

在指定路徑的多個檔案中搜尋一個 ANSI 字串。被搜尋的檔案列表會顯示在目前視窗內。如果目前文檔被修改，EmEditor 會顯示是否將更改儲存到目前檔案的提示消息框。您能明確地發送該消息或用
[Editor\_FindInFilesA](../macro/editor_findinfilesa) 內嵌函式。

```cpp
EE_FIND_IN_FILESA
wParam = 0;
lParam = (LPARAM) (GREP_INFOA*) pGrepInfo;
```

## 參數

`pGrepInfo`

指定一個指標指向 [GREP\_INFOA 結構](../structure/grep_infoa)。

## 返回值

返回 FALSE，如果使用者中止，不然，返回 TRUE。

## 支援版本

支援 EmEditor 4.02 或之後的版本。
