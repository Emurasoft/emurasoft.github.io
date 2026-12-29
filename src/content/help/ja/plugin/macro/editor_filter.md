# Editor\_Filter

指定する文字列と設定で文書にフィルターをかけます。このインライン関数を使うか、または [EE\_FILTER](../message/ee_filter) メッセージを直接送ることができます。

```cpp
int Editor_Filter( HWND hwnd, LPCWSTR szFilter, int iColumn, UINT64 nFlags,
INT_PTR xBegin, INT_PTR xEnd, int nVisibleLinesAbove = -1, int nVisibleLinesBelow = -1 );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szFilter`

検索する文字列を指定します。

`iColumn`

検索したい列を、0 を基底とするインデックスで指定します。-1 を指定すると行全体から検索します。-2 を指定すると `xBegin` と `xEnd`
パラメーターによってテキストの開始位置と終了位置を指定します。

`nFlags`

次の値を組み合わせて指定します。

| 値 | 説明 |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | ブックマークが設定された行のみ一致します。このフラグは FLAG\_FIND\_UNBOOKMARKED\_ONLY と一緒に指定することはできません。 |
| FLAG\_FIND\_CASE | 大文字と小文字を区別して検索します。 |
| FLAG\_FIND\_CONTINUE | 次に EE\_FILTER メッセージを呼ぶ際にフィルターをクリアしないことを示します。この EE\_FILTER メッセージの直後には、フィルターが適用されず、次のメッセージまでフィルターの適用を待ちます。このフラグは複数レベルのフィルターを作成する時に使用します。FLAG\_FIND\_KEEP\_PREVIOUS フラグと似ていますが、EE\_FILTER メッセージを呼び出す毎にフィルターが適用されないため、複数のレベルが存在する場合には、FLAG\_FIND\_KEEP\_PREVIOUS より高速に動作します。 |
| FLAG\_FIND\_CR\_LF | 改行コードが CR+LF の行に一致します。このフラグは、FLAG\_FIND\_MATCH\_NL と一緒に指定する必要があります。 |
| FLAG\_FIND\_CR\_ONLY | 改行コードが CR のみの行に一致します。このフラグは、FLAG\_FIND\_MATCH\_NL と一緒に指定する必要があります。 |
| FLAG\_FIND\_ESCAPE | 文字列をエスケープ シーケンスで指定します。 |
| FLAG\_FIND\_FUZZY | あいまい一致を使用します。Version 22.0 以上で利用できます。 |
| FLAG\_FIND\_KEEP\_PREVIOUS | この EE\_FILTER メッセージによって既存のフィルターをクリアしないことを示します。このフラグは複数レベルのフィルターを作成する時に使用します。 |
| FLAG\_FIND\_LOGICAL\_OR | 複数レベルのフィルターの場合、以前のレベルに論理和 (論理 OR) でフィルターを実行します。Version 15.0 以上で利用できます。 |
| FLAG\_FIND\_LF\_ONLY | 改行コードが LF のみの行に一致します。このフラグは、FLAG\_FIND\_MATCH\_NL と一緒に指定する必要があります。 |
| FLAG\_FIND\_LINK\_FILE | `szFilter` が改行で分割された複数の検索文字列を含むリンク ファイルへのファイルのパスであることを指定します。行にタブ文字が含まれている場合、検索文字列はタブを含まない最初の文字列になります。 `szFilter` は EmEditor インストール パスからの相対パスにすることができます。%USERPROFILE% などの環境変数を含むこともできます。Version 21.6 以上で利用できます。 |
| FLAG\_FIND\_MATCH\_NL | 指定する改行コードに一致します。このフラグは、FLAG\_FIND\_CR\_LF、FLAG\_FIND\_CR\_ONLY、FLAG\_FIND\_LF\_ONLY、または FLAG\_FIND\_NL\_OTHERS と一緒に指定します。 |
| FLAG\_FIND\_NEGATIVE | 指定する文字列に一致する行を除外します。 |
| FLAG\_FIND\_NL\_OTHERS | 改行コードが存在しない行に一致します。これらの行には、ファイルの最終行、および改行コードなしで次の行に続く非常に長い行が含まれます。このフラグは、FLAG\_FIND\_MATCH\_NL と一緒に指定する必要があります。 |
| FLAG\_FIND\_NUMBER\_RANGE | [数値範囲表現](../../howto/search/number_range_syntax) に一致します。このフラグは、FLAG\_FIND\_ESCAPE または FLAG\_FIND\_REG\_EXP と一緒に指定することはできません。 |
| FLAG\_FIND\_ONLY\_WORD | 単語のみを検索します。 |
| FLAG\_FIND\_REG\_EXP | 文字列を正規表現で指定します。 |
| FLAG\_FIND\_REMOVE\_LAST | 最後に追加されたフィルターのレベルを削除します。Version 14.8 以上で利用できます。 |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | ブックマークが設定されていない行のみ一致します。このフラグは FLAG\_FIND\_BOOKMARKED\_ONLY と一緒に指定することはできません。 |
| FLAG\_FIND\_WHOLE\_STRING | 文字列全体に一致します。 |
| FLAG\_FILTER\_BEGIN | 開始フィルターを指定します。このフラグは FLAG\_FILTER\_END と一緒に指定することはできません。Version 20.1 以上で利用できます。 |
| FLAG\_FILTER\_END | 終了フィルターを指定します。このフラグは FLAG\_FILTER\_BEGIN と一緒に指定することはできません。Version 20.1 以上で利用できます。 |

`xBegin`

各行で検索したいテキストの最初の文字の 0 を基底とするインデックスを、論理文字単位で指定します。行の最後から `xEnd` で指定する文字数だけを検索する場合には -1 を指定します。このパラメーターを有効にするには `iColumn` パラメーターに -2 を指定する必要があります。

`xEnd`

各行で検索したいテキストの直後の文字の 0 を基底とするインデックスを、論理文字単位で指定します。行の最後まで全部を検索する場合には -1 を指定します。このパラメーターを有効にするには `iColumn` パラメーターに -2 を指定する必要があります。

`nVisibleLinesAbove`

一致した各行の上に表示する行数を、0 から 20 までの値で指定します。-1 を指定するか、このパラメーターを省略すると、現在の設定は変更されません。

`nVisibleLinesBelow`

一致した各行の下に表示する行数を、0 から 20 までの値で指定します。-1 を指定するか、このパラメーターを省略すると、現在の設定は変更されません。

## 戻り値

戻り値は、フィルターに一致する行数になります。指定文字列が空で、かつ FLAG\_FIND\_BOOKMARKED\_ONLY、FLAG\_FIND\_UNBOOKMARKED\_ONLY、FLAG\_FIND\_MATCH\_NL、FLAG\_FIND\_WHOLE\_STRING のいずれも指定されていない場合など、フィルターが 1 つも残らない場合、戻り値は -1 になります。正規表現の構文エラーなどのエラーが発生した場合も、戻り値は -1 になります。FLAG\_FIND\_CONTINUE が指定されている場合、戻り値は 0 になります。

## 例

次の例では、`error` を含む行だけを表示し、プラグインをもう一度実行するとすべての行を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nFilters = Editor_GetFilter( hwndView, -1, NULL, 0, NULL, NULL, NULL, NULL );
	if( nFilters > 0 ){
		Editor_Filter( hwndView, L"", -1, 0, 0, 0 );   // フィルターを解除する
		return;
	}
	const int nLines = Editor_Filter( hwndView, L"error", -1, 0, 0, 0 );
	WCHAR sz[80];
	swprintf_s( sz, L"%d lines", nLines );
	Editor_SetStatusW( hwndView, sz );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 14.7 以上で利用できます。
