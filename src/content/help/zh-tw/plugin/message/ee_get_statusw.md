# EE\_GET\_STATUSW

以 Unicode 字串檢索最後顯示在狀態列上的訊息。EmEditor 在開啟檔案後顯示的檔案大小和行數不會被檢索。您能明確地傳送該訊息或用 [Editor\_GetStatusW](../macro/editor_getstatusw) 內嵌函式。

```cpp
EE_GET_STATUSW
wParam = nBufSize;
lParam = (LPARAM) (LPWSTR) szStatus;
```

## 參數

`nBufSize`

用字元數指定緩衝區的大小，包括終止空字元。如果 `szStatus` 為 NULL，您可以指定 0。如果緩衝區大小不夠， `szStatus` 不會檢索任何字串。

`szStatus`

指定要檢索字串的緩衝區。如果指定值為是空 (NULL)，返回足夠的緩衝區大小來檢索字串。

## 返回值

返回檢索字串所需的緩衝區大小 (字元數，包括終止空字元)。如果狀態列已隱藏，返回值為 0。
