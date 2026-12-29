# Editor\_GetStatusA

以 ANSI 字串檢索最後顯示在狀態列上的訊息。EmEditor 在開啟檔案後顯示的檔案大小和行數不會被檢索。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_STATUSA 訊息](../message/ee_get_statusa)。

```cpp
UINT_PTR Editor_GetStatusA( HWND hwnd, LPCSTR szStatus, UINT_PTR nBufSize );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nBufSize`

用位元組數指定檢索字串的緩衝區的大小，包括終止空字元。如果 `szStatus` 為 NULL，您必須指定 0。如果緩衝區大小不夠，返回值為 0，而且緩衝區的內容無效。

`szStatus`

指定來接收字串的緩衝區。如果指定值為空 (NULL)，會返回足夠用來檢索字串的緩衝區大小。

## 返回值

如果 `szStatus` 為空 (NULL)，返回足夠檢索字串的緩衝區大小 (以位元組為單位)，包括終止空字元。否則，返回複製的位元組數 (包括終止空字元)，如果緩衝區大小不夠，則返回 0。
