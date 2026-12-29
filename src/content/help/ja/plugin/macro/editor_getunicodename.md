# Editor\_GetUnicodeName

指定された文字または文字列のUnicode名を取得します。このインライン関数を使うか、または
[EE\_GET\_UNICODE\_NAME](../message/ee_get_unicode_name) メッセージを直接送ることができます。

```cpp
int Editor_GetUnicodeName( HWND hwnd, LPWSTR pBuf, int cchBuf, LPCWSTR pstrSrc, int cchSrc );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pBuf`

Unicode名を取得するバッファーを指定します。

`cchBuf`

バッファーのサイズを、終端 NULL 文字を含めて文字単位で指定します。

`pstrSrc`

ソース文字または文字列を指定します。

`cchSrc`

`pstrSrc` で指定された文字数を指定します。-1 を指定した場合、`pstrSrc` は NULL で終わる必要があり、その長さが使用されます。

## 戻り値

`cchBuf` に 0 を指定した場合、バッファーに必要なサイズを終端 NULL 文字を含めて文字単位で返します。`cchBuf` が 0 以外の場合、バッファーにコピーされた文字数を終端 NULL 文字を含めずに返します。`pstrSrc` が NULL の場合、0 を返します。

## 例

次の例では、選択した文字の Unicode 名を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 何も選択されていない
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	WCHAR szName[1024] = { 0 };
	Editor_GetUnicodeName( hwndView, szName, _countof( szName ), buf.data(), -1 );
	MessageBoxW( hwndView, szName, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 19.1 以上で利用できます。
