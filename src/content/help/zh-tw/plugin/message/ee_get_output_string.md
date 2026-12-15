# EE\_GET\_OUTPUT\_STRING

檢索輸出列中的文字。您能明確地發送該消息或用 [Editor\_GetOutputString](../macro/editor_getoutputstring) 內嵌函式。

```cpp
EE_GET_OUTPUT_STRING
wParam = (WPARAM) (UINT) cchBuf;
lParam = (LPARAM) (LPWSTR) pBuf;
```

## 參數

`cchBuf`

用字元數指定緩衝區大小，包括終止空字元。

`pBuf`

指定指標指向接收文字的緩衝區。

## 返回值

如果 `cchBuf` 為 0 或 `pBuf` 為 NULL，返回值是接收文字所需的緩衝區大小 (字元數，包括終止空字元)。否則，返回值是已複製的字元數 (包括終止空字元)。如果尚未建立輸出列，返回值為 0。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
