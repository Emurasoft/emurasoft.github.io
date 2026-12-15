# Editor\_GetLineA

在指定行檢索 ANSI 文字。您能直接用該內嵌函式或明確地發送 [EE\_GET\_LINEA](../message/ee_get_linea) 消息。

```cpp
UINT_PTR Editor_GetLineA( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPSTR szString );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pGetLineInfo`

指標至 [GET\_LINE\_INFO](../structure/get_line_info) 結構。

`szString`

指標至會接收文字的緩衝區。

## 返回值

如果 _pGetLineInfo->cch_ 為零，返回值是接收文字所需的緩衝區大小 (位元組數)。如果 _pGetLineInfo->cch_ 非零，不使用返回值。
