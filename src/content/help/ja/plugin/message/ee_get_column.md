# EE\_GET\_COLUMN

CSV モードで指定する列の文字列を取得します。このメッセージを直接送るか、または
[Editor\_GetColumn](../macro/editor_getcolumn) インライン関数を使うことができます。

```cpp
EE_GET_COLUMN
wParam = (WPARAM) 0;
lParam = (LPARAM) (COLUMN_STRUCT*) pColumnStruct;
```

## パラメーター

`pColumnStruct`

[COLUMN\_STRUCT](../structure/column_struct) 構造体へのポインターを指定します。

## 戻り値

成功すると、テキストを取得するのに必要なバッファーのサイズを終端 Null 文字を含めて文字単位で返します。失敗すると負の値になります。戻り値は、テキストを取得するのに必要な正確な値より大きくなることがあります。

## バージョン

Version 16.8 以上で利用できます。
