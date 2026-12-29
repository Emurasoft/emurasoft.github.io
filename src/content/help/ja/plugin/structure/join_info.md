# JOIN\_INFO

[EE\_JOIN](../message/ee_join) メッセージで使用します。

```cpp
typedef struct _JOIN_INFO {
	UINT cbSize;
	UINT flags;
	LPCWSTR pszDocument1;
	LPCWSTR pszDocument2;
	LPCWSTR pszColumn1;
	LPCWSTR pszColumn2;
	LPCWSTR pszSelect;
	UINT iDocument3;
	int nLimit;
	LPCWSTR pszSeparator;
} JOIN_INFO;
```

## フィールド

`cbSize`

この構造体のサイズ、sizeof( JOIN\_INFO ) を指定します。JOIN\_INFO\_V1\_SIZE も指定できます。その場合、 `nLimit` と `pszSeparator` フィールドは使用されません。

`flags`

次の値を組み合わせて指定します。

| 値 | 説明 |
| --- | --- |
| JOIN\_FLAG\_UNIQUE\_KEY\_1 | 第1文書の指定した列には一意キーが含まれます。 |
| JOIN\_FLAG\_UNIQUE\_KEY\_2 | 第2文書の指定した列には一意キーが含まれます。 |
| JOIN\_FLAG\_INCLUDE\_ALL\_1 | 第1文書のすべての行が出力に含まれます。第1文書にマッチしない行が存在する場合、出力文書には空のセルが含まれます。 |
| JOIN\_FLAG\_INCLUDE\_ALL\_2 | 第2文書のすべての行が出力に含まれます。第2文書にマッチしない行が存在する場合、出力文書には空のセルが含まれます。 |
| JOIN\_FLAG\_MATCH\_CASE | 大文字と小文字を区別します。 |
| JOIN\_FLAG\_SIMPLE\_JOIN | キーを使用しないで、単純に結合します。これを指定した場合、 `pszColumn1` と `pszColumn2` パラメーターは無視されます。 |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_1 | 第1文書のヘディングを無視します。第1文書のヘディングは、結合された文書に残ります。 |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_2 | 第2文書のヘディングを無視します。 |
| JOIN\_FLAG\_CONTAIN | Key1 は Key2 を含みます。Version 20.0 以上で利用できます。 |
| JOIN\_FLAG\_START\_WITH | Key1 は Key2 から始まります。Version 20.0 以上で利用できます。 |
| JOIN\_FLAG\_END\_WITH | Key1 は Key2 で終わります。Version 20.0 以上で利用できます。 |
| JOIN\_FLAG\_MATCH\_SPLIT\_BOTH | 両方の分割文字列が一致します。Version 20.0 以上で利用できます。 |
| JOIN\_FLAG\_MATCH\_SPLIT\_ONE | Key1 は 分割した Key2 に一致します。Version 20.0 以上で利用できます。 |
| JOIN\_FLAG\_FUZZY | あいまい一致を使用します。このフラグは、JOIN\_FLAG\_END\_WITH、JOIN\_FLAG\_MATCH\_SPLIT\_BOTH、または JOIN\_FLAG\_MATCH\_SPLIT\_ONE と共に指定することはできません。このフラグは動作を遅くします。Version 22.0 以上で利用できます。 |
| JOIN\_FLAG\_SWAP | JOIN\_FLAG\_CONTAIN、JOIN\_FLAG\_START\_WITH、JOIN\_FLAG\_END\_WITH、または JOIN\_FLAG\_MATCH\_SPLIT\_ONE と共に指定されている場合、Key1 と Key2 を入れ替えます。この場合、\_1 で終わるフラグは第2文書に、\_2 で終わるフラグは第1文書に適用されます。Version 20.0 以上で利用できます。 |

JOIN\_FLAG\_SIMPLE\_JOIN、JOIN\_FLAG\_CONTAIN、JOIN\_FLAG\_START\_WITH、JOIN\_FLAG\_END\_WITH、JOIN\_FLAG\_MATCH\_SPLIT\_BOTH、JOIN\_FLAG\_MATCH\_SPLIT\_ONE を互いに組み合わせることはできません。いずれも指定されていない場合は、キー全体が一致する必要があります。

`pszDocument1`

第1文書を特定する文字列を指定します。この値は、ファイル名、完全パスの付いたファイル名、またはコロン (:) で始まる現在のグループ内の文書の 1 を基底とするインデックスになります。例えば、"filename.csv"、"C:\\data\\filename.csv"、または ":2" と指定することができます。空の文字列を指定すると、アクティブな文書が使用されます。

`pszDocument2`

第2文書を特定する文字列を指定します。この値のフォーマットは `pszDocument1` と同じです。

`pszColumn1`

第1文書のキー列を特定する文字列を指定します。この値は、列の最初の行、またはコロン (:) で始まる列の 1 を基底とするインデックスになります。例えば、"first\_name"、":5" と指定することができます。

`pszColumn2`

第2文書のキー列を特定する文字列を指定します。この値のフォーマットは `pszColumn1` と同じです。

`pszSelect`

出力文書にどの列を選択するかを示す文字列を指定します。例えば、"file1.csv>column1,file2.csv>column2" と指定することができます。前の列と連結するには「,」の代わりに「+」を、最初の空でない値を使用するには「,」の代わりに「\|」を使用します。列は、コロン (:) とそれに続く 1 を基底とするインデックス、または範囲で指定することもできます。例えば、":1>:2"、"file1.csv>1-3" と指定することができます。空の文字列を指定すると、両方の文書のすべての列が含まれます。NULL は指定できません。

`iDocument3`

関数が戻ると、このフィールドには出力文書の 0 を基底とするインデックスが代入されます。

`nLimit`

セルあたりの分割数の上限を指定します。0 を指定すると、分割数は制限されません。JOIN\_FLAG\_MATCH\_SPLIT\_BOTH または JOIN\_FLAG\_MATCH\_SPLIT\_ONE が指定されていない場合、このフィールドは無視されます。

`pszSeparator`

セルを分割する際に使用する区切り文字列を指定します。JOIN\_FLAG\_MATCH\_SPLIT\_BOTH または JOIN\_FLAG\_MATCH\_SPLIT\_ONE が指定されていない場合、このフィールドは無視されます。

## バージョン

Version 14.8 以上で利用できます。
