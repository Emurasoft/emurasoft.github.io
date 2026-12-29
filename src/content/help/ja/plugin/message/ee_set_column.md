# EE\_SET\_COLUMN

CSV モードで指定する列に文字列を設定または挿入します。このメッセージを直接送るか、または
[Editor\_SetColumn](../macro/editor_setcolumn) インライン関数を使うことができます。

```cpp
EE_SET_COLUMN
wParam = (WPARAM) 0;
lParam = (LPARAM) (COLUMN_STRUCT*) pColumnStruct;
```

## パラメーター

`pColumnStruct`

[COLUMN\_STRUCT](../structure/column_struct) 構造体へのポインターを指定します。

## 戻り値

成功すると 0 または正の値を返します。失敗すると負の値を返します。

高速ビュー モードでは、編集が有効でない限り E\_NOTIMPL を返します。

## バージョン

Version 16.7 以上で利用できます。
