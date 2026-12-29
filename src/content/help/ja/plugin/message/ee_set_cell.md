# EE\_SET\_CELL

CSV モードで指定するセルに文字列を設定します。このメッセージを直接送るか、または
[Editor\_SetCell インライン関数](../macro/editor_setcell) を使うことができます。

```cpp
EE_SET_CELL
wParam = (WPARAM) (GET_CELL_INFO*) pGetCellInfo;
lParam = (LPARAM) (LPWSTR) szString;
```

## パラメーター

`pGetCellInfo`

[GET\_CELL\_INFO 構造体](../structure/get_cell_info) へのポインターを指定します。

`szString`

設定する文字列を指定します。

## 戻り値

成功すると 0 または正の値を返します。失敗すると負の値を返します。

高速ビュー モードでは、編集が有効でない限り E\_NOTIMPL を返します。

## バージョン

Version 16.7 以上で利用できます。
