# Editor\_Join

SQL においての JOIN 操作と同様な方法を使って、2個の CSV 文書を結合して新規文書を作成します。このインライン関数を使うか、または [EE\_JOIN](../message/ee_join) メッセージを直接送ることができます。

```cpp
int Editor_Join( HWND hwnd, UINT nFlags, LPCWSTR pszDocument1, LPCWSTR pszColumn1, LPCWSTR pszDocument2, LPCWSTR pszColumn2, LPCWSTR pszSelect, LPCWSTR pszSeparator, int nLimit, int* piDocument3 );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nFlags`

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

`pszColumn1`

第1文書のキー列を特定する文字列を指定します。この値は、列の最初の行、またはコロン (:) で始まる列の 1 を基底とするインデックスになります。例えば、"first\_name"、":5" と指定することができます。

`pszDocument2`

第2文書を特定する文字列を指定します。この値のフォーマットは pszDocument1 と同じです。

`pszColumn2`

第2文書のキー列を特定する文字列を指定します。この値のフォーマットは pszColumn1 と同じです。

`pszSelect`

出力文書にどの列を選択するかを示す文字列を指定します。例えば、"file1.csv>column1,file2.csv>column2" と指定することができます。',' の代わりに '+' を使用すると前の列と連結し、'\|' を使用すると最初の空でない値を使用します。列は、コロン (:) とそれに続く 1 を基底とするインデックス、または範囲で指定することもできます。例えば、":1>:2"、"file1.csv>1-3" と指定することができます。空の文字列を指定すると、両方の文書のすべての列が含まれます。NULL は指定できません。

`pszSeparator`

セルを分割する際に使用する区切り文字列を指定します。JOIN\_FLAG\_MATCH\_SPLIT\_BOTH または JOIN\_FLAG\_MATCH\_SPLIT\_ONE が指定されていない場合、このパラメーターは無視されます。

`nLimit`

セルあたりの最大分割数を指定します。0 を指定すると、分割数は制限されません。JOIN\_FLAG\_MATCH\_SPLIT\_BOTH または JOIN\_FLAG\_MATCH\_SPLIT\_ONE が指定されていない場合、このパラメーターは無視されます。

`piDocument3`

関数が戻ると、このフィールドには出力文書の 0 を基底とするインデックスが代入されます。これが NULL の場合、このフィールドは無視されます。

## 戻り値

戻り値は、出力文書の行数になります。エラーが発生すると戻り値は負の数になります。エラーが発生すると、戻り値は次のいずれかの値になることがあります。

| 値 | 説明 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 第1文書が見つかりません。 |
| E\_DOCUMENT\_2\_NOT\_FOUND | 第2文書が見つかりません。 |
| E\_COLUMN\_1\_NOT\_FOUND | 1 つ目の列 (`pszColumn1`) が見つかりません。 |
| E\_COLUMN\_2\_NOT\_FOUND | 2 つ目の列 (`pszColumn2`) が見つかりません。 |
| E\_SELECT\_SYNTAX | 列を選択する文字列 (`pszSelect`) の中に構文エラーがあります。 |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | 列を選択する文字列 (`pszSelect`) の中に指定した文書が見つかりません。 |
| E\_SELECT\_COLUMN\_NOT\_FOUND | 列を選択する文字列 (`pszSelect`) の中に指定した列が見つかりません。 |
| E\_DIFFERENT\_CSV\_MODE | 異なる CSV モードです。 |
| E\_NOT\_MDI | タブが有効になっている必要があります。 |
| E\_FILTER\_NOT\_SUPPORTED | いずれかの文書でフィルターが有効になっています。 |
| E\_INVALIDARG | フラグの組み合わせが正しくありません。 |
| E\_WRITE\_TEMP\_FILE | 一時ファイルの書き込みエラー。 |
| E\_ABORT | ユーザーによって中止されました。 |
| E\_FAIL | 詳細不明のエラー。 |

## 例

次の例では、ウィンドウの最初の 2 つの文書を、それぞれの最初の列をキーにして結合します。タブを有効にしておく必要があります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int iDocument3 = 0;
	const int nLines = Editor_Join( hwndView, DEF_JOIN_FLAG | JOIN_FLAG_INCLUDE_ALL_1, L":1", L":1", L":2", L":1", L":1>:1,:1>:2,:2>:2", L"", 0, &iDocument3 );
	WCHAR sz[80];
	swprintf_s( sz, L"Result: %d", nLines );
	Editor_SetStatusW( hwndView, sz );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 14.8 以上で利用できます。
