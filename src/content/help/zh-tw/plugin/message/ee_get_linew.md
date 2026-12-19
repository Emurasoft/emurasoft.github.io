# EE\_GET\_LINEW

檢索指定行的 Unicode 文字。您能明確地傳送該訊息或用
[Editor\_GetLineW](../macro/editor_getlinew) 內嵌函式。

```cpp
EE_GET_LINEW
wParam = (WPARAM) (GET_LINE_INFO*) pGetLineInfo;
lParam = (LPARAM) (LPWSTR) szString;
```

## 參數

`pGetLineInfo`

指標指向 [GET\_LINE\_INFO](../structure/get_line_info) 結構。

`szString`

指標指向會接收文字的緩衝區。

## 返回值

如果 _pGetLineInfo->cch_ 為零，返回值是接收文字所需的緩衝區大小 (字元數)。如果 _pGetLineInfo->cch_ 非零，不使用返回值。
