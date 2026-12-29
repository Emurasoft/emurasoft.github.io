# Editor\_EnumHighlight

強調文字列の一覧を取得します。このインライン関数を使うか、または [EE\_ENUM\_HIGHLIGHT](../message/ee_enum_highlight) メッセージを直接送ることができます。

```cpp
size_t Editor_EnumHighlight( HWND hwnd, LPWSTR pBuf, size_t cchBuf );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`cchBuf`

バッファーのサイズを文字単位で指定します。バッファーの最後には、ヌル文字 2 個分を確保する必要があります。0
を指定すると、必要なバッファーのサイズを取得します。

`pBuf`

強調文字列の一覧を取得するバッファーを指定します。このバッファーに強調文字列がヌル文字で区切られて格納されます。最後の強調文字列の後には、ヌル文字が 2
個格納されます。cchBuf に 0 を指定した場合は、pBuf を NULL に指定することができます。

各文字列の最初の文字は、色と次の値の組み合わせになります。

| 値 | 説明 |
| --- | --- |
| 0 から 9 まで | 色。この値をマスクするには HIGHLIGHT\_COLOR\_MASK を使用します。 |
| HIGHLIGHT\_WORD | 単語のみ。 |
| HIGHLIGHT\_RIGHT\_SIDE | 行の右を強調。 |
| HIGHLIGHT\_INSIDE\_TAG | タグの内側のみ。 |
| HIGHLIGHT\_REG\_EXP | 正規表現。 |
| HIGHLIGHT\_CASE | 大文字と小文字を区別。 |
| HIGHLIGHT\_RIGHT\_ALL | 行の右全部を強調。 |

この文字は 0 の場合もあるため、空の文字列が必ずしもリストの終わりとは限りません。戻り値のサイズまで読み取ってください。

## 戻り値

必要なバッファーのサイズが返されます。

## 例

次の例では、構成の強調表示する文字列を、アウトプット バーに表示します。各文字列の最初の文字は、色とオプションを表します。この文字は 0 の場合もあるため、ループは空の文字列ではなく、バッファーの終わりで終了します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const size_t cch = Editor_EnumHighlight( hwndView, NULL, 0 );
	if( cch <= 1 )  return;   // 強調表示する文字列がない
	std::vector<WCHAR> buf( cch );
	Editor_EnumHighlight( hwndView, buf.data(), (UINT)cch );

	std::wstring str;
	LPCWSTR p = buf.data();
	LPCWSTR pEnd = p + cch - 1;
	while( p < pEnd ){
		WCHAR szColor[20];
		swprintf_s( szColor, L"Color %d: ", ( *p++ & HIGHLIGHT_COLOR_MASK ) + 1 );
		str += szColor;
		str += p;
		str += L"\r\n";
		p += wcslen( p ) + 1;
	}
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 7.00 以上で利用できます。
