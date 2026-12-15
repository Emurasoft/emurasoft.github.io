# GET\_CELL\_INFO

[Editor\_GetCell](../macro/editor_getcell) インライン関数、 [Editor\_SetCell](../macro/editor_setcell) インライン関数 ( [EE\_GET\_CELL](../message/ee_get_cell) メッセージ、 [EE\_SET\_CELL](../message/ee_set_cell) メッセージ) で使用します。

```cpp
typedef struct _GET_CELL_INFO {
	UINT_PTR cch;
	UINT flags;
	UINT_PTR yLine;
	int iColumn;
} GET_CELL_INFO;
```

## フィールド

`cch`

[Editor\_GetCell](../macro/editor_getcell) インライン関数 ( [EE\_GET\_CELL](../message/ee_get_cell) メッセージ) で使用する場合、テキストを取得するバッファー (`szString`) のサイズを、終端 Null 文字を含めて文字単位で指定します。0 を指定すると、テキストはコピーされません。このフィールドが 0 かどうかにかかわらず、戻り値はバッファーに必要なサイズ (文字単位) です。 `iColumn` フィールドが -1 の場合、このフィールドは無視されます。 [Editor\_SetCell](../macro/editor_setcell) インライン関数 ( [EE\_SET\_CELL](../message/ee_set_cell) メッセージ) では使用しません。

`flags`

[Editor\_GetCell](../macro/editor_getcell) インライン関数 ( [EE\_GET\_CELL](../message/ee_get_cell) メッセージ) で使用する場合、次のいずれかの値を指定します。

| 値 | 説明 |
| --- | --- |
| CELL\_INCLUDE\_NONE | 出力テキストには囲む2重引用符も区切り文字列も含まれません。 |
| CELL\_INCLUDE\_QUOTES | 出力テキストには囲む2重引用符が含まれますが、区切り文字列は含まれません。 |
| CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER | 出力テキストには囲む2重引用符も区切り文字列も含まれます。 |

[Editor\_SetCell](../macro/editor_setcell) インライン関数 ( [EE\_SET\_CELL](../message/ee_set_cell) メッセージ) で使用する場合、次のいずれかの値を指定します。

| 値 | 説明 |
| --- | --- |
| CELL\_AUTO\_QUOTE | 文字列に区切り文字、改行、引用符が含まれていないかを確認し、必要なら自動的にエスケープを行い、引用符を追加します。 |
| CELL\_DONT\_QUOTE | 上の処理を行いません。 |
| CELL\_ALWAYS\_QUOTE | 常に引用符を追加します。 |

`yLine`

取得または設定するセルの論理行番号を、0 を基底とする値で指定します。

`iColumn`

取得または設定する列の 0 を基底とするインデックスを指定します。Editor\_GetCell インライン関数 (EE\_GET\_CELL メッセージ) で -1 を指定すると、列の数を返します。文書が CSV モードでない場合は 0 を返します。

## バージョン

EmEditor Professional Version 14.7 以上で利用できます。
