# EE\_GET\_CELL

指定するセルのUnicodeテキストを取得します。このメッセージを直接送るか、または
[Editor\_GetCell インライン関数](../macro/editor_getcell) を使うことができます。

```cpp
EE_GET_CELL
wParam = (WPARAM) (GET_CELL_INFO*) pGetCellInfo;
lParam = (LPARAM) (LPWSTR) szString;
```

## パラメーター

`pGetCellInfo`

[GET\_CELL\_INFO 構造体](../structure/get_cell_info) へのポインターを指定します。

`szString`

テキストを取得するバッファーへのポインターを指定します。

## 戻り値

_pGetCellInfo->cch_ が 0 かどうかにかかわらず、テキストを取得するバッファーに必要なサイズを文字単位で返します。 _pGetCellInfo->iColumn_
に -1 を指定した場合、列の数を返します。文書が CSV モードでない場合は 0 を返します。行または列が存在しない場合も 0 を返します。高速ビュー モードでは、それまでに表示された列のみが数えられ、それ以外の列は取得できません。バッファーが小さすぎる場合、テキストは途中で切り捨てられます。Version 26.5.3 以前では、CELL\_INCLUDE\_QUOTES または CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER を指定すると、この場合のテキストは空になります。

## バージョン

Version 14.7 以上で利用できます。
