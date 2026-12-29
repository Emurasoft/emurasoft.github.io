# Editor\_GetFilter

現在の文書にかけられているフィルターの文字列と設定を取得します。このインライン関数を使うか、または [EE\_GET\_FILTER](../message/ee_get_filter) メッセージを直接送ることができます。

```cpp
int Editor_GetFilter( HWND hwnd, int iFilter, LPWSTR pszFilter, UINT cchFilter, int* piColumn, DWORD64* pnFlags, INT_PTR* pxBegin, INT_PTR* pxEnd );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iFilter`

取得するフィルターのレベルの 0 を基底とするインデックスを指定します。-1 を指定すると、フィルターの数を返し、他のパラメーターは使用されません。0 以上を指定する場合、他のパラメーターのポインターに NULL を指定することはできません。

`pszFilter`

フィルター文字列を取得するバッファーを指定します。

`cchFilter`

フィルター文字列を取得するバッファーのサイズを文字単位で指定します。バッファーには、終端の NULL 文字を含めて、文字列全体が入る大きさが必要です。文字列は切り詰められません。

`piColumn`

フィルターが適用されている列の、0 を基底とするインデックスを格納する整数へのポインターを指定します。行全体から検索する場合、このインデックスは -1 になります。`pxBegin` と `pxEnd` で範囲が指定されている場合は -2 になります。

`pnFlags`

フラグを取得する 64-bit 整数へのポインターを指定します。取得されるフラグは次の値の組み合わせになります。他のビットも設定されることがあります。値を調べるには、& 演算子を使用してください。

| 値 | 説明 |
| --- | --- |
| FLAG\_FIND\_BOOKMARKED\_ONLY | ブックマークが設定された行のみ一致します。このフラグは FLAG\_FIND\_UNBOOKMARKED\_ONLY と一緒に指定することはできません。 |
| FLAG\_FIND\_CASE | 大文字と小文字を区別して検索します。 |
| FLAG\_FIND\_CR\_LF | 改行コードが CR+LF の行に一致します。このフラグは、FLAG\_FIND\_MATCH\_NL と一緒に指定する必要があります。 |
| FLAG\_FIND\_CR\_ONLY | 改行コードが CR のみの行に一致します。このフラグは、FLAG\_FIND\_MATCH\_NL と一緒に指定する必要があります。 |
| FLAG\_FIND\_ESCAPE | 文字列をエスケープ シーケンスで指定します。 |
| FLAG\_FIND\_FUZZY | あいまい一致を使用します。Version 22.0 以上で利用できます。 |
| FLAG\_FIND\_LOGICAL\_OR | 複数レベルのフィルターの場合、以前のレベルに論理和 (論理 OR) でフィルターを実行します。 |
| FLAG\_FIND\_LF\_ONLY | 改行コードが LF のみの行に一致します。このフラグは、FLAG\_FIND\_MATCH\_NL と一緒に指定する必要があります。 |
| FLAG\_FIND\_LINK\_FILE | `pszFilter` が改行で分割された複数の検索文字列を含むリンク ファイルへのファイルのパスであることを指定します。行にタブ文字が含まれている場合、検索文字列はタブを含まない最初の文字列になります。 `pszFilter` は EmEditor インストール パスからの相対パスにすることができます。%USERPROFILE% などの環境変数を含むこともできます。Version 21.6 以上で利用できます。 |
| FLAG\_FIND\_MATCH\_NL | 指定する改行コードに一致します。このフラグは、FLAG\_FIND\_CR\_LF、FLAG\_FIND\_CR\_ONLY、FLAG\_FIND\_LF\_ONLY、または FLAG\_FIND\_NL\_OTHERS と一緒に指定します。 |
| FLAG\_FIND\_NEGATIVE | 指定する文字列に一致する行を除外します。 |
| FLAG\_FIND\_NL\_OTHERS | 改行コードが存在しない行に一致します。これらの行には、ファイルの最終行、および改行コードなしで次の行に続く非常に長い行が含まれます。このフラグは、FLAG\_FIND\_MATCH\_NL と一緒に指定する必要があります。 |
| FLAG\_FIND\_NUMBER\_RANGE | [数値範囲表現](../../howto/search/number_range_syntax) に一致します。このフラグは、FLAG\_FIND\_ESCAPE または FLAG\_FIND\_REG\_EXP と一緒に指定することはできません。 |
| FLAG\_FIND\_ONLY\_WORD | 単語のみを検索します。 |
| FLAG\_FIND\_REG\_EXP | 文字列を正規表現で指定します。 |
| FLAG\_FIND\_UNBOOKMARKED\_ONLY | ブックマークが設定されていない行のみ一致します。このフラグは FLAG\_FIND\_BOOKMARKED\_ONLY と一緒に指定することはできません。 |
| FLAG\_FIND\_WHOLE\_STRING | 文字列全体が一致するものを検索します。 |
| FLAG\_FILTER\_BEGIN | 開始フィルターを指定します。このフラグは FLAG\_FILTER\_END と一緒に指定することはできません。Version 20.1 以上で利用できます。 |
| FLAG\_FILTER\_END | 終了フィルターを指定します。このフラグは FLAG\_FILTER\_BEGIN と一緒に指定することはできません。Version 20.1 以上で利用できます。 |

`pxBegin`

各行で検索するテキストの最初の文字の 0 を基底とするインデックス (論理文字単位) を取得する整数へのポインターを指定します。行の最後から、`pxEnd` で取得される文字数だけを検索する場合には -1 になります。

`pxEnd`

各行で検索するテキストの直後の文字の 0 を基底とするインデックス (論理文字単位) を取得する整数へのポインターを指定します。行の最後まで全部を検索する場合には -1 になります。

## 戻り値

iFilter が 0 以上でメッセージが成功すると、戻り値は TRUE になります。iFilter が -1 の場合、戻り値はフィルターの数になります。この数には、フィルターを中止した後も文字列がフィルター ツール バーに残っているフィルターなど、適用されていないフィルターも含まれます。フィルター ツール バーが作成されていない場合、戻り値は 0 になります。

## 例

次の例では、現在のフィルターの文字列を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = L"Filter:\n";
	const int nFilters = Editor_GetFilter( hwndView, -1, NULL, 0, NULL, NULL, NULL, NULL );
	for( int i = 0; i < nFilters; i++ ){
		WCHAR sz[1024] = { 0 };
		int iColumn = -1;
		DWORD64 nFlags = 0;
		INT_PTR xBegin = 0, xEnd = 0;
		Editor_GetFilter( hwndView, i, sz, _countof( sz ), &iColumn, &nFlags, &xBegin, &xEnd );
		str += sz;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 16.0 以上で利用できます。
