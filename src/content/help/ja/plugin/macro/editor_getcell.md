# Editor\_GetCell

指定するセルのUnicodeテキストを取得します。このインライン関数を使うか、または [EE\_GET\_CELL](../message/ee_get_cell) メッセージを直接送ることができます。

```cpp
UINT_PTR Editor_GetCell( HWND hwnd, GET_CELL_INFO* pGetCellInfo, LPWSTR szString );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pGetCellInfo`

[GET\_CELL\_INFO 構造体](../structure/get_cell_info) へのポインターを指定します。

`szString`

テキストを取得するバッファーへのポインターを指定します。

## 戻り値

_pGetCellInfo->cch_ に 0 を指定した場合、バッファーに必要なサイズを文字単位で返します。 _pGetCellInfo->cch_
が 0 以外の場合は利用されません。 _pGetCellInfo->iColumn_ に -1 を指定した場合、列の数を返します。
