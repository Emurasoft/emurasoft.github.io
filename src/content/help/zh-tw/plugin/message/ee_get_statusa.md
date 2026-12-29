# EE\_GET\_STATUSA

以 ANSI 字串檢索最後顯示在狀態列上的訊息。EmEditor 在開啟檔案後顯示的檔案大小和行數不會被檢索。您能明確地傳送該訊息或用 [Editor\_GetStatusA 內嵌函式](../macro/editor_getstatusa)。

```cpp
EE_GET_STATUSA
wParam = nBufLen;
lParam = (LPARAM) (LPSTR) szMessage;
```

## 參數

`nBufLen`

用位元組數指定檢索字串的緩衝區的大小，包括終止空字元。如果 `szMessage` 為 NULL，您必須指定 0。如果緩衝區大小不夠，返回值為 0，而且緩衝區的內容無效。

`szMessage`

指定要檢索字串的緩衝區。如果指定的是空 (NULL)，返回足夠的緩衝區大小來檢索字串。

## 返回值

如果 `szMessage` 為空 (NULL)，返回足夠檢索字串的緩衝區大小 (以位元組為單位)，包括終止空字元。否則，返回複製的位元組數 (包括終止空字元)，如果緩衝區大小不夠，則返回 0。
