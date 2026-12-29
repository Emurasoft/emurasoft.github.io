# EE\_FIND\_IN\_FILESA

在指定路徑的多個檔案中搜尋一個 ANSI 字串。被搜尋的檔案清單會顯示在目前視窗內。如果目前文件被修改，EmEditor 會顯示是否將更改儲存到目前檔案的提示訊息框。您能明確地傳送該訊息或用
[Editor\_FindInFilesA](../macro/editor_findinfilesa) 內嵌函式。

即使指定了 FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER，目前的文件也會關閉。若要保留該文件，請改用 [Editor\_FindInFiles 內嵌函式](../macro/editor_findinfiles)。

```cpp
EE_FIND_IN_FILESA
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
