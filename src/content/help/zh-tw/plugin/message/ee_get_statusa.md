# EE\_GET\_STATUSA

檢索顯示在狀態列上的 ANSI 文本。您能明確地發送該消息或用 [Editor\_GetStatusA 內嵌函式](../macro/editor_getstatusa)。

```cpp
EE_GET_STATUSA
wParam = nBufLen;
lParam = (LPARAM) (LPSTR) szMessage;
```

## 參數

`nBufLen`

用位元組數指定緩沖區的大小，包括終止空字符。您能指定 0 如果 `szMessage` 為空。如果緩沖區大小不夠， `szMessage` 不會檢索任何字符串。

`szMessage`

指定要檢索字符串的緩沖區。如果指定的是空 (NULL)，返回足夠的緩沖區大小來檢索字符串。

## 返回值

如果 `szMessage` 為空 (NULL)，返回足夠檢索字符串的緩沖區大小 (以位元組為單位)，包括終止空字符。否則，返回複製的位元組數 (包括終止空字符)，如果緩沖區大小不夠，則返回 0。
