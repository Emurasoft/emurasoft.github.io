# EE\_GET\_LINEA

在指定行檢索 ANSI 文字。您能明確地傳送該訊息或用 [Editor\_GetLineA](../macro/editor_getlinea) 內嵌函式。

```cpp
EE_GET_LINEA
wParam = (WPARAM) (GET_LINE_INFO*) pGetLineInfo;
lParam = (LPARAM) (LPSTR) szString;
```

## 參數

`pGetLineInfo`

指定指標指向
[GET\_LINE\_INFO](../structure/get_line_info)
結構。

`szString`

指標指向會接收文字的緩衝區。文字會使用文件編碼對應的 ANSI 代碼頁進行轉換，如果編碼是 Unicode (包括 UTF-8)，則使用系統 ANSI 代碼頁。不在代碼頁中的字元會遺失。若要檢索所有字元，請使用 Unicode 版本。

## 返回值

如果 _pGetLineInfo->cch_ 為零，返回值是接收文字所需的緩衝區大小 (位元組數)。如果 _pGetLineInfo->cch_ 非零，不使用返回值。

緩衝區必須足以容納整行。否則，文字不會以空字元終止。
