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

成功すると、テキストを取得するのに必要なバッファーのサイズを終端 Null 文字を含めて文字単位で返します。失敗すると負の値になります。戻り値は、テキストを取得するのに必要な正確な値より大きくなることがあります。高速ビュー モードでは、それまでに表示された列のみを取得できます。また、テキストが 67,108,864 文字より長い場合も失敗します。Version 26.5.3 以前では、それ以外の列に対して、エラーではなく空の文字列が返されます。

## バージョン

Version 16.8 以上で利用できます。
