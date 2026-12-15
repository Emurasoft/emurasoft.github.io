# Editor\_GetStatusA

檢索顯示在狀態列上的 ANSI 文字。您能直接用該內嵌函式或明確地發送 [EE\_GET\_STATUSA 消息](../message/ee_get_statusa)。

```cpp
UINT_PTR Editor_GetStatusA( HWND hwnd, LPCSTR szStatus, UINT_PTR nBufSize );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nBufSize`

用字元數指定緩衝區大小來檢索字串，包括終止空字元。您能指定 0，如果 `szStatus` 為空。如果緩衝區大小不夠， `szStatus` 不會接收字串。

`szStatus`

指定來接收字串的緩衝區。如果指定值為空 (NULL)，會返回足夠用來檢索字串的緩衝區大小。

## 返回值

如果 `szStatus` 為空 (NULL)，返回足夠檢索字串的緩衝區大小 (以位元組為單位)，包括終止空字元。否則，返回複製的位元組數 (包括終止空字元)，如果緩衝區大小不夠，則返回 0。
