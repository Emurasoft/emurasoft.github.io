# COLUMN\_STRUCT

[Editor\_GetColumn](../macro/editor_getcolumn) インライン関数 ( [EE\_GET\_COLUMN](../message/ee_get_column) メッセージ) または [Editor\_SetColumn](../macro/editor_setcolumn) インライン関数 ( [EE\_SET\_COLUMN](../message/ee_set_column) メッセージ) で使用します。

```cpp
typedef struct _COLUMN_STRUCT {
	UINT cbSize;
	int iColumn;
	UINT_PTR yLineTop;
	UINT_PTR yLines;
	LPWSTR pBuf;
	UINT_PTR cchBuf;
	LPCWSTR pszDelimiter;
	UINT flags;
	HGLOBAL hGlobalData;
} COLUMN_STRUCT;
```

## フィールド

`cbSize`

この構造体のサイズをバイト数で指定します。

`iColumn`

列のインデックスを指定します。

`yLineTop`

設定する最初の行の行番号を指定します。0 を指定すると、最初の行を指定します。

`yLines`

行数を制限として指定します。0 を指定すると、制限は指定されません。

`pBuf`

Editor\_SetColumn インライン関数 (EE\_SET\_COLUMN メッセージ) で使用する場合、設定する文字列を指定します。文字列は、 `pszDelimiter` で指定される区切り文字で区切ることができます。Editor\_GetColumn インライン関数 (EE\_GET\_COLUMN メッセージ) で使用する場合、文字列を取得するバッファーを指定します。

`cchBuf`

Editor\_GetColumn インライン関数 (EE\_GET\_COLUMN メッセージ) で使用する場合、バッファーのサイズを文字単位で指定します。

`pszDelimiter`

`pBuf` で指定された文字列を区切る区切り文字列を指定します。これが空の場合、列のすべてのセルで同じ文字列が使用されます。

`flags`

次のいずれかの値を指定します。

|     |     |
| --- | --- |
| CELL\_AUTO\_QUOTE | 文字列に区切り文字、改行、引用符が含まれていないかを確認し、必要なら自動的にエスケープを行い、引用符を追加します。 |
| CELL\_DONT\_QUOTE | 上の処理を行いません。 |
| CELL\_ALWAYS\_QUOTE | 常に引用符を追加します。 |
| USE\_HGLOBAL | Editor\_GetColumn インライン関数 (EE\_GET\_COLUMN メッセージ) で使用する場合、hGlobalData フィールドが新規に割り当てられたグローバル メモリを受け取ることを指定します。このフラグを使用する場合、pBuf と cchBuf フィールドは 0 でなければなりません。 |

Editor\_SetColumn インライン関数 (EE\_SET\_COLUMN メッセージ) で使用する場合、次の値も組み合わせることができます。

|     |     |
| --- | --- |
| SET\_COLUMN\_INSERT | 既存の列を設定する代わりに、 `iColumn` の位置に新しい列を挿入します。 `iColumn` が既存の列でない場合、新しい列は最後に追加されます。 |
| SET\_COLUMN\_IGNORE\_INCONSISTENT | `pBuf` に `pszDelimiter` で区切られた文字列が行数より多く含まれている場合、余分な文字列を無視します。このフラグを指定しない場合、メッセージは E\_INCONSISTENT\_NUM\_OF\_CELLS で失敗します。 |

`hGlobalData`

Editor\_GetColumn インライン関数 (EE\_GET\_COLUMN メッセージ) で使用する場合、新規に割り当てられたグローバル メモリ オブジェクトへのハンドルを受け取る変数を指定します。呼び出し側はこのメモリ オブジェクトを GlobalFree 関数を用いて解放する必要があります。
