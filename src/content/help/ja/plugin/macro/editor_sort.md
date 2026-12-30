# Editor\_Sort

文書を並べ替えます。このインライン関数を使うか、または [EE\_SORT](../message/ee_sort) メッセージを直接送ることができます。

```cpp
HRESULT Editor_Sort( HWND hwnd, UINT nFlags, LPCWSTR pszLocale, int nNumOfColumns, COLUMN_INFO* anColumns, BOOL* pbModified );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nFlags`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| NORM\_IGNORECASE | 大文字と小文字を区別しないで並べ替えます。 |
| NORM\_IGNOREKANATYPE | ひらがなとカタカナを区別しないで並べ替えます。 |
| NORM\_IGNORENONSPACE | 場所を取らない文字を区別しないで並べ替えます。 |
| NORM\_IGNORESYMBOLS | 記号を無視して並べ替えます。 |
| NORM\_IGNOREWIDTH | 半角文字と全角文字の違いは無視されます。例えば、「Ｃａｔ」と「cat」は同一とみなされます。全角文字は中国語と日本語の文章で使用されているフォーマットです。 |
| SORT\_ASCEND | 昇順に並べ替えます。このフラグが指定されていない場合は、降順に並べ替えます。 |
| SORT\_BINARY\_COMPARISON | ロケールを無視して、高速にバイナリ比較を行います。 |
| SORT\_COLUMNS | 列を並べ替えます。これが指定されていない場合、行を並べ替えます。Version 22.1 以上で利用できます。 |
| SORT\_DATE | 日付と時刻で並べ替えます。 |
| SORT\_DELETE\_DUPLICATE | SORT\_COLUMNS と共に指定されている場合、指定行のセルが重複する列を削除します。 |
| SORT\_DIGITSASNUMBERS | \[AからZへ並べ替え\] コマンドまたは \[ZからAへ並べ替え\] コマンドを使用時でも、数字が数として扱われます。例えば、「2」は「10」の前に並べ替えられます。 |
| SORT\_DIGIT\_GROUPING | 数字に桁区切りを許可します。Version 22.3 以上で利用できます。 |
| SORT\_IGNORE\_PREFIX | 数字を並べ替える際、先頭の数字以外の文字は無視されます。 |
| SORT\_INSPECT\_NOT\_SEL\_ONLY | 箱型選択または複数選択が存在する時でも、行全体を調べます。SORT\_REMOVE\_EMPTY と同じ値です。SORT\_COLUMNS が指定されている場合、この値は SORT\_REMOVE\_EMPTY として扱われます。Version 19.0 以上で利用できます。 |
| SORT\_IPV4 | IPv4 アドレスを並べ替えます。Version 18.9 以上で利用できます。 |
| SORT\_IPV6 | IPv6 アドレスを並べ替えます。Version 18.9 以上で利用できます。 |
| SORT\_LENGTH | 文字数で並べ替えます。 |
| SORT\_LENGTH\_VIEW | \[短い文字列から長い文字列へ並べ替え\] コマンドまたは \[長い文字列から短い文字列へ並べ替え\] コマンドを使用時、全角文字が2文字として扱われます。 |
| SORT\_MOVE\_CURSOR | 並べ替え時、カーソルを正しい位置に移動します。Version 26.1 以上で利用できます。 |
| SORT\_NUM | 数字を並べ替えます。 |
| SORT\_GROUP\_IDENTICAL | 出現頻度で並べ替える時、同じ文字列をグループ化します。SORT\_OCCURRENCE と共に指定する必要があります。Version 19.8 以上で利用できます。 |
| SORT\_OCCURRENCE | 出現頻度で並べ替えます。 |
| SORT\_RANDOM | ランダムに並べ替えます。 |
| SORT\_REMOVE\_EMPTY | SORT\_COLUMNS と共に指定されている場合、指定行のセルが空の列を削除します。SORT\_INSPECT\_NOT\_SEL\_ONLY と同じ値です。Version 20.0 以上で利用できます。Version 26.5.3 以前では、空のセルを持つ最初の列のみが削除されます。 |
| SORT\_REVERSE | 逆順に並べ替えます。Version 19.0 以上で利用できます。 |
| SORT\_SIMILARITY | 現在の行との類似度で並べ替えます。Version 25.3 以上で利用できます。 |
| SORT\_SELECTION\_ONLY | 選択された行のみ並べ替えます。 |
| SORT\_STABLE | 常に順位の位置関係を保ったままソートを行います。このフラグが指定されていると、指定されていない場合に比べて、通常、遅くなります。 |
| SORT\_STRINGSORT | 句読点が記号と同様に扱われます。 |
| SORT\_TEXT | テキストを並べ替えます。 |
| SORT\_UNQUOTE\_CELLS | CSV 文書で引用符を取り除いた文字列で比較します。例えば、セル文字列が _"a""b"_ の場合、実際に比較する文字列は _a"b_ になります。Version 17.6 以上で利用できます。 |
| SORT\_WORDS | 単語数で並べ替えます。 |

SORT\_COLUMNS が指定されていない場合、このパラメーターから読み取られるのは SORT\_SELECTION\_ONLY と比較オプション (NORM\_IGNORECASE、NORM\_IGNOREKANATYPE、NORM\_IGNORENONSPACE、NORM\_IGNORESYMBOLS、NORM\_IGNOREWIDTH、SORT\_BINARY\_COMPARISON、SORT\_DIGITSASNUMBERS、SORT\_DIGIT\_GROUPING、SORT\_GROUP\_IDENTICAL、SORT\_IGNORE\_PREFIX、SORT\_INSPECT\_NOT\_SEL\_ONLY、SORT\_LENGTH\_VIEW、SORT\_MOVE\_CURSOR、SORT\_STABLE、SORT\_STRINGSORT、SORT\_UNQUOTE\_CELLS) のみで、これらはすべての列に適用されます。並べ替えの種類 (SORT\_TEXT、SORT\_NUM、SORT\_DATE、SORT\_LENGTH、SORT\_WORDS、SORT\_OCCURRENCE、SORT\_RANDOM、SORT\_REVERSE、SORT\_SIMILARITY、SORT\_IPV4、または SORT\_IPV6)、SORT\_ASCEND、および SORT\_DELETE\_DUPLICATE は、各 [COLUMN\_INFO 構造体](../structure/column_info) の `nFlags` フィールドに指定する必要があります。SORT\_COLUMNS が指定されている場合、`nNumOfColumns` は 1 でなければならず、このパラメーターは COLUMN\_INFO 構造体の `nFlags` フィールドと組み合わされます。

`pszLocale`

並べ替えで使用するロケールを指定します。これが空の場合、カスタマイズ ダイアログ ボックスで指定されているロケールを使用します。

`pbModified`

メッセージが処理されて文書が変更されると TRUE が設定され、そうでない場合は FALSE が設定される変数へのポインターを指定します。このパラメーターは NULL にすることができます。関数が失敗した場合、変数は変更されません。

`nNumOfColumns`

`anColumns` パラメーターに指定されている列の数を指定します。

`anColumns`

並べ替える列とフラグを含む COLUMN\_INFO 構造体の配列を指定します。このフィールドは NULL にすることはできません。

## 戻り値

行または列が並べ替えられた場合は S\_OK を返します。文書にフィルターがかけられている場合など、何も並べ替えられなかった場合は S\_FALSE を返します。負の値は失敗を意味します。SORT\_SELECTION\_ONLY が指定されていて何も選択されていない場合、戻り値は E\_NO\_SELECTION になります。`nNumOfColumns` が 0 の場合、または CSV 文書でない文書で列が指定されている場合、戻り値は E\_INVALIDARG になります。高速ビュー モードでは、編集が有効でない限り E\_NOTIMPL を返します。

## 例

次の例では、CSV 文書を、2 列目の数値の大きい順に並べ替えます。見出しの行は並べ替えません。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLUMN_INFO ci = { 0 };
	ci.iCol = 1;            // 2 番目の列
	ci.nFlags = SORT_NUM;   // 小さい順に並べ替えるには SORT_ASCEND を追加する
	Editor_Sort( hwndView, SORT_STABLE, L"", 1, &ci, NULL );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 16.4 以上で利用できます。
