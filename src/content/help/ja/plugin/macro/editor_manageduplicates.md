# Editor\_ManageDuplicates

重複行を削除またはブックマークします。このインライン関数を使うか、または [EE\_MANAGE\_DUPLICATES](../message/ee_manage_duplicates) メッセージを直接送ることができます。

```cpp
HRESULT Editor_ManageDuplicates( HWND hwnd, UINT nFlags, int nNumOfColumns, int* anColumns, INT_PTR* pnFound, int nNumOfColumnsToCombine = 0, int* anColumnsToCombine = NULL, LPCWSTR pszInsert = NULL, UINT nCombineFlags = 0, LPCWSTR pszLocale = NULL );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nFlags`

次の値を組み合わせて指定します。

| 値 | 説明 |
| --- | --- |
| MANAGE\_DUPLICATES\_ADJACENT\_ONLY | 隣接する行のみを調べます。このフラグは文書が既に並べ替えられている場合に使用すると便利です。 |
| MANAGE\_DUPLICATES\_BOOKMARK | 重複行にブックマークを設定します。このフラグが指定されていない場合は、重複行を削除します。 |
| MANAGE\_DUPLICATES\_IGNORE\_CASE | 大文字と小文字を区別しません。 |
| MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_CELLS | CSV 文書の場合、空のセルを無視します。複数の列が指定されている場合、無視されるのは、指定した列のすべてのセルが空のときだけです。Version 17.6 以上で利用できます。 |
| MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_LINES | 空行を無視します。 |
| MANAGE\_DUPLICATES\_INCLUDE\_ALL | 各重複のすべての行を削除、または各重複のすべての行にブックマークを設定します。 |
| MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY | 箱型選択または複数選択が存在する時、選択された文字列のみを調べます。この定数は plugin.h で MANAGE\_DUPLIDATES と綴られています。Version 19.0 以上で利用できます。 |
| MANAGE\_DUPLICATES\_SELECTION\_ONLY | 選択した行のみを調べます。 |

`nNumOfColumns`

`anColumns` パラメーターに指定されている列の数を指定します。これが 0 だと行全体が調べられます。

`anColumns`

重複行を調べる列の 0 を基底とするインデックスの配列を指定します。 `nNumOfColumns` パラメーターが 0 の場合 NULL を指定することができます。

`pnFound`

削除またはブックマークされた (既にブックマークされている行も含む) 行数が格納されます。このパラメーターは NULL にすることができます。関数が失敗した場合、変数は変更されません。

`nNumOfColumnsToCombine`

`anColumnsToCombine` フィールドに指定されている列の数を指定します。

`anColumnsToCombine`

結合する列の 0 を基底とするインデックスの配列を指定します。 `nNumOfColumnsToCombine` フィールドが 0 の場合 NULL を指定することができます。列が結合されるのは `nNumOfColumns` が 0 より大きい場合のみです。それ以外の場合、 `anColumnsToCombine`、 `pszInsert`、 `nCombineFlags`、 `pszLocale` は無視されます。

`pszInsert`

CSV 文書の上下隣の重複したセルを結合する時に挿入する文字列を指定します。

`nCombineFlags`

次の値の組み合わせを指定します。文字列を並べ替えるには SORT\_ENABLED を指定する必要があり、他のフラグと組み合わせて並べ替えの動作を指定します。重複した文字列を削除するには SORT\_DELETE\_DUPLICATE を指定する必要があります。

| 値 | 説明 |
| --- | --- |
| NORM\_IGNORECASE | 大文字と小文字を区別しないで並べ替えます。 |
| NORM\_IGNOREKANATYPE | ひらがなとカタカナを区別しないで並べ替えます。 |
| NORM\_IGNORENONSPACE | 場所を取らない文字を区別しないで並べ替えます。 |
| NORM\_IGNORESYMBOLS | 記号を無視して並べ替えます。 |
| NORM\_IGNOREWIDTH | 半角文字と全角文字の違いは無視されます。例えば、「Ｃａｔ」と「cat」は同一とみなされます。全角文字は中国語と日本語の文章で使用されているフォーマットです。 |
| SORT\_ASCEND | 昇順に並べ替えます。このフラグが指定されていない場合は、降順に並べ替えます。 |
| SORT\_BINARY\_COMPARISON | ロケールを無視して、高速にバイナリ比較を行います。 |
| SORT\_DATE | 日付と時刻で並べ替えます。 |
| SORT\_DELETE\_DUPLICATE | 重複した文字列を削除します。 |
| SORT\_DIGITSASNUMBERS | \[AからZへ並べ替え\] コマンドまたは \[ZからAへ並べ替え\] コマンドを使用時でも、数字が数として扱われます。例えば、「2」は「10」の前に並べ替えられます。 |
| SORT\_ENABLED | 文字列を並べ替えます。 |
| SORT\_IGNORE\_PREFIX | 数字を並べ替える際、先頭の数字以外の文字は無視されます。 |
| SORT\_IPV4 | IPv4 アドレスを並べ替えます。Version 18.9 以上で利用できます。 |
| SORT\_IPV6 | IPv6 アドレスを並べ替えます。Version 18.9 以上で利用できます。 |
| SORT\_LENGTH | 文字数で並べ替えます。 |
| SORT\_LENGTH\_VIEW | \[短い文字列から長い文字列へ並べ替え\] コマンドまたは \[長い文字列から短い文字列へ並べ替え\] コマンドを使用時、全角文字が2文字として扱われます。 |
| SORT\_NUM | 数字を並べ替えます。 |
| SORT\_GROUP\_IDENTICAL | 出現頻度で並べ替える時、同じ文字列をグループ化します。SORT\_OCCURRENCE と共に指定する必要があります。Version 19.8 以上で利用できます。 |
| SORT\_OCCURRENCE | 出現頻度で並べ替えます。 |
| SORT\_RANDOM | ランダムに並べ替えます。 |
| SORT\_REMOVE\_EMPTY | 空の文字列を削除します。Version 20.0 以上で利用できます。 |
| SORT\_REVERSE | 逆順に並べ替えます。Version 19.0 以上で利用できます。 |
| SORT\_STABLE | 常に順位の位置関係を保ったままソートを行います。このフラグが指定されていると、指定されていない場合に比べて、通常、遅くなります。 |
| SORT\_STRINGSORT | 句読点が記号と同様に扱われます。 |
| SORT\_TEXT | テキストを並べ替えます。 |
| SORT\_WORDS | 単語数で並べ替えます。 |

`pszLocale`

並べ替えで使用するロケールを指定します。これが空の場合、カスタマイズ ダイアログ ボックスで指定されているロケールを使用します。

## 戻り値

戻り値は HRESULT 値になります。0 以上の整数は成功を意味し、0 未満の整数は失敗を意味します。文書にフィルターがかけられている場合など、何も変更されなかった場合、戻り値は S\_FALSE になります。高速ビュー モードでは、MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY が指定されている場合、または行を削除する操作で編集が有効でない場合、戻り値は E\_NOTIMPL になります。

## 例

次の例では、重複する行を削除します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	INT_PTR nFound = 0;
	Editor_ManageDuplicates( hwndView, 0, 0, NULL, &nFound );
	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines were deleted.", nFound );
	Editor_SetStatusW( hwndView, sz );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 16.4 以上で利用できます。
