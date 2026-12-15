# EE\_GET\_LINEA

在指定行檢索 ANSI 文字。您能明確地發送該消息或用 [Editor\_GetLineA](../macro/editor_getlinea) 內嵌函式。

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

指標指向會接收文字的緩衝區。

## 返回值

如果 _pGetLineInfo->cch_ 為零，返回值是接收文字所需的緩衝區大小 (位元組數)。如果 _pGetLineInfo->cch_ 非零，不使用返回值。
