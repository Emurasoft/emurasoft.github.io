# Editor\_FindReplace

文字列を検索または置換します。このインライン関数を使うか、または [EE\_FIND\_REPLACE メッセージ](../message/ee_find_replace) を直接送ることができます。

```cpp
HRESULT Editor_FindReplace( HWND hwnd, UINT64 nFlags, LPCWSTR pszFind, LPCWSTR pszReplace, UINT64* pnCount, UINT64* pnMatchedLines );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nFlags`

次の値の組み合わせになります。

| 定数 | 説明 |
| --- | --- |
| FLAG\_FIND\_AROUND | 文末(文頭)まで検索したら、文頭(文末)に移動する。 |
| FLAG\_FIND\_BOL | 正規表現「^」が選択の最初に一致することができます。Version 17.4 以上で利用できます。 |
| FLAG\_FIND\_BOOKMARK | 見つかった行にブックマークを設定します。 |
| FLAG\_FIND\_CASE | 大文字と小文字を区別します。 |
| FLAG\_FIND\_COUNT | 文字列の一致する数を数えます。 |
| FLAG\_FIND\_COUNT\_FREQUENCY | 抽出の結果より頻出文字列の表を作成します。FLAG\_FIND\_EXTRACT、および FLAG\_FIND\_LINE\_ONLY または FLAG\_FIND\_MATCHED\_ONLY のいずれかと組み合わせて使用します。ウィンドウのタブが有効である必要があります。Version 19.5 以上で利用できます。 |
| FLAG\_FIND\_EMBEDDED\_NL | CSV文書に埋め込まれた改行コードを検索し、その他の改行コードは検索しません。 |
| FLAG\_FIND\_EOL | 正規表現「$」が選択の最後に一致することができます。Version 17.4 以上で利用できます。 |
| FLAG\_FIND\_ESCAPE | エスケープ シーケンスを使用します。 |
| FLAG\_FIND\_EXTRACT | 見つかった行を抽出して新規文書を作成します。 |
| FLAG\_FIND\_FILENAMES\_ONLY | ファイル名だけを抽出します。FLAG\_FIND\_EXTRACT と組み合わせて使用します。FLAG\_FIND\_LINE\_ONLY または FLAG\_FIND\_MATCHED\_ONLY と組み合わせて指定できません。 |
| FLAG\_FIND\_LINE\_ONLY | 検索した文字列を含む行全体だけを抽出します。FLAG\_FIND\_OUTPUT\_DISPLAY と同じ値です。FLAG\_FIND\_EXTRACT と組み合わせて使用します。 |
| FLAG\_FIND\_MATCHED\_ONLY | 一致した文字列だけを抽出します。FLAG\_FIND\_EXTRACT と組み合わせて使用します。 |
| FLAG\_FIND\_FUZZY | あいまい一致を使用します。Version 22.0 以上で利用できます。 |
| FLAG\_FIND\_INSERT\_COLUMN | 一致した文字列を CSV 文書の新しい列に抽出します。1 つ以上の列が選択されている必要があります。FLAG\_FIND\_EXTRACT と組み合わせて指定する必要があります。 |
| FLAG\_FIND\_LINK\_FILE | `pszFind` が改行で分割された複数の検索文字列を含むリンク ファイルへのファイルのパスであることを指定します。単一の文字列の置換には使用できません。Version 21.6 以上で利用できます。 |
| FLAG\_FIND\_LOOKAROUND | 選択範囲のみの正規表現を使用する検索で周辺を見ます。Version 17.4 以上で利用できます。 |
| FLAG\_FIND\_NEXT | カーソル位置より下方向に検索します。これが指定されていない場合、上方向に検索します。 |
| FLAG\_FIND\_NO\_OVERLAP | 次を検索または前を検索で、重ならない文字列のみ一致します。 |
| FLAG\_FIND\_NO\_PROMPT | 検索する文字列が見つからなくてもプロンプト ダイアログ ボックスを表示しません。 |
| FLAG\_FIND\_NUMBER\_RANGE | [数値範囲表現](../../howto/search/number_range_syntax) に一致します。このフラグは、FLAG\_FIND\_ESCAPE または FLAG\_FIND\_REG\_EXP と一緒に指定することはできません。 |
| FLAG\_FIND\_ONLY\_WORD | 単語のみを検索します。 |
| FLAG\_FIND\_OPEN\_DOC | 同じフレーム ウィンドウ内に開いているすべての文書から検索します。 |
| FLAG\_FIND\_OUTPUT | 抽出結果をアウトプット バーに表示します。FLAG\_FIND\_EXTRACT と組み合わせて使用します。 |
| FLAG\_FIND\_REG\_EXP | 正規表現を使って検索します。 |
| FLAG\_FIND\_REGEX\_BOOST | 正規表現エンジンとして Boost.Regex を使用します。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 正規表現エンジンとして Onigmo を使用し、Ruby 構文を使用します。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 正規表現エンジンとして Onigmo を使用し、Perl 構文を使用します。Version 24.4 以上で利用できます。 |
| FLAG\_FIND\_SAVE\_HISTORY | 次の検索用に、検索文字列を保存します。 |
| FLAG\_FIND\_SELECT\_ALL | 一致する文字列をすべて選択します。 |
| FLAG\_FIND\_SEPARATE\_CRLF | CR と LF を別々に扱います。 |
| FLAG\_FIND\_SEL\_ONLY | 選択範囲のみ検索します。 |
| FLAG\_REPLACE\_ALL | すべて置換します。 |
| FLAG\_REPLACE\_SEL\_ONLY | すべて置換の場合に選択範囲のテキストのみを対象とします。FLAG\_REPLACE\_ALL とともに指定する必要があります。 |

`pszFind`

\[in\] 検索する文字列を指定します

`pszReplace`

\[in\] 置換後の文字列を指定します。置換でない場合には、NULL を指定する必要があります。FLAG\_FIND\_EXTRACT が指定されている場合、文書は変更されず、置換した結果の文字列が抽出されます。この場合、この値には NULL または空でない文字列を指定する必要があります。NULL でない場合は、FLAG\_FIND\_REG\_EXP または FLAG\_FIND\_NUMBER\_RANGE も指定する必要があります。

`pnCount`

\[out\] nFlags が FLAG\_FIND\_COUNT, FLAG\_FIND\_BOOKMARK, FLAG\_FIND\_SELECT\_ALL, FLAG\_FIND\_EXTRACT または FLAG\_REPLACE\_ALL を含んでいる場合、一致する数を受け取る変数へのポインターを指定します。このパラメーターは NULL にすることができます。関数が失敗した場合、変数は変更されません。

`pnMatchedLines`

\[out\] nFlags が FLAG\_FIND\_COUNT, FLAG\_FIND\_BOOKMARK, FLAG\_FIND\_SELECT\_ALL, FLAG\_FIND\_EXTRACT または FLAG\_REPLACE\_ALL を含んでいる場合、一致する行数を受け取る変数へのポインターを指定します。このパラメーターは NULL にすることができます。関数が失敗した場合、変数は変更されません。

## 戻り値

文字列が見つかった場合は S\_OK を返します。見つからない場合は S\_FALSE を返します。ただし、FLAG\_REPLACE\_ALL、FLAG\_FIND\_COUNT、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_BOOKMARK、または FLAG\_FIND\_EXTRACT を指定した場合は、文字列が見つからなくても S\_OK を返します。この場合は、一致した数を確認してください。エラーが発生すると、戻り値は負の数になります。負の値には、次の値が含まれます。ユーザーが検索を中止すると、E\_ABORT を返し、致命的なエラーが発生すると E\_FAIL を返します。構造体の `cbSize` フィールドが正しくない場合、または FLAG\_REPLACE\_ALL を指定しないで複数の文字列の置換を指定した場合も、E\_FAIL を返します。指定したフラグを同時に使用できない場合は、E\_INVALIDARG を返します。FLAG\_FIND\_SELECT\_ALL が指定されていて、複数選択が無効になっている場合も、E\_INVALIDARG を返します。FLAG\_FIND\_SEL\_ONLY が指定されていて、何も選択されていない場合は、E\_NO\_SELECTION を返します。高速ビュー モードで置換後の文字列を指定した場合、編集が有効でない限り E\_NOTIMPL を返します。FLAG\_FIND\_INSERT\_COLUMN、FLAG\_FIND\_NUMBER\_RANGE、FLAG\_FIND\_FUZZY、または FLAG\_FIND\_LINK\_FILE を指定した場合も E\_NOTIMPL を返します。

## 例

次の例では、正規表現を使用して、すべての行の末尾の空白とタブを削除し、置換した数を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT64 nCount = 0;
	const HRESULT hr = Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"[ \\t]+$", L"", &nCount, NULL );
	if( FAILED( hr ) )  return;
	WCHAR sz[80];
	swprintf_s( sz, L"%llu lines were changed.", nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 15.7 以上で利用できます。
