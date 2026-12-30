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

列の 0 を基底とするインデックスを指定します。

`yLineTop`

設定または取得する最初の行の論理行番号を、0 を基底とする値で指定します。

`yLines`

設定または取得する行数を指定します。0 を指定すると、`yLineTop` 以降のすべての行が使用されます。`yLineTop` + `yLines` は、文書の行数を超えることはできません。

`pBuf`

Editor\_SetColumn インライン関数 (EE\_SET\_COLUMN メッセージ) で使用する場合、設定または挿入する文字列を指定します。文字列は、 `pszDelimiter` で指定される区切り文字列で区切ることができます。NULL は指定できません。セルを空にする場合、または空の列を挿入する場合は、空の文字列を指定してください。Editor\_GetColumn インライン関数 (EE\_GET\_COLUMN メッセージ) で使用する場合、NULL を指定する必要があります。テキストは `hGlobalData` で返されます。

`cchBuf`

Editor\_SetColumn インライン関数 (EE\_SET\_COLUMN メッセージ) では使用しません。Editor\_GetColumn インライン関数 (EE\_GET\_COLUMN メッセージ) で使用する場合、0 を指定する必要があります。

`pszDelimiter`

Editor\_SetColumn インライン関数 (EE\_SET\_COLUMN メッセージ) で使用する場合、 `pBuf` で指定された文字列を区切る区切り文字列を指定します。これが空の場合、列のすべてのセルで同じ文字列が使用されます。Editor\_GetColumn インライン関数 (EE\_GET\_COLUMN メッセージ) で使用する場合、返されるテキストのセルの間に挿入する区切り文字列を指定します。

`flags`

Editor\_SetColumn インライン関数 (EE\_SET\_COLUMN メッセージ) で使用する場合、次のいずれかの値を指定します。

| 値 | 説明 |
| --- | --- |
| CELL\_AUTO\_QUOTE | 文字列に区切り文字、改行、引用符が含まれていないかを確認し、必要なら自動的にエスケープを行い、引用符を追加します。 |
| CELL\_DONT\_QUOTE | 上の処理を行いません。 |
| CELL\_ALWAYS\_QUOTE | 常に引用符を追加します。 |

次の値も組み合わせることができます。

| 値 | 説明 |
| --- | --- |
| SET\_COLUMN\_INSERT | 既存の列を設定する代わりに、 `iColumn` の位置に新しい列を挿入します。 `iColumn` が既存の列でない場合、新しい列は最後に追加されます。 |
| SET\_COLUMN\_IGNORE\_INCONSISTENT | `pBuf` に `pszDelimiter` で区切られた文字列が行数より多く含まれている場合、余分な文字列を無視します。このフラグを指定しない場合、メッセージは E\_INCONSISTENT\_NUM\_OF\_CELLS で失敗します。Version 23.0 以上で利用できます。 |

Editor\_GetColumn インライン関数 (EE\_GET\_COLUMN メッセージ) で使用する場合、次のいずれかの値を指定します。

| 値 | 説明 |
| --- | --- |
| CELL\_INCLUDE\_NONE | 出力テキストには囲む2重引用符も区切り文字列も含まれません。 |
| CELL\_INCLUDE\_QUOTES | 出力テキストには囲む2重引用符が含まれますが、区切り文字列は含まれません。 |
| CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER | 出力テキストには囲む2重引用符も区切り文字列も含まれます。 |

次の値も組み合わせることができます。

| 値 | 説明 |
| --- | --- |
| CELL\_DONT\_CHECK\_DELIMITER | 各セルが `pszDelimiter` を含んでいるかどうかを調べません。このフラグを指定しない場合、いずれかのセルが `pszDelimiter` を含んでいると、メッセージは失敗します。Version 26.5.3 以前では、高速ビュー モードの場合、セルは調べられません。 |
| USE\_HGLOBAL | テキストを `hGlobalData` で返すことを指定します。このフラグを指定しなくてもテキストは `hGlobalData` で返されますが、指定することをお勧めします。 |

`hGlobalData`

Editor\_GetColumn インライン関数 (EE\_GET\_COLUMN メッセージ) で使用する場合、新規に割り当てられたグローバル メモリ オブジェクトへのハンドルを受け取る変数を指定します。呼び出し側はこのメモリ オブジェクトを GlobalFree 関数を用いて解放する必要があります。

## バージョン

EmEditor Professional Version 16.7 以上で利用できます。
