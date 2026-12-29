# Editor\_EnumConfig

利用可能な構成の一覧を取得します。このインライン関数を使うか、または [EE\_ENUM\_CONFIG](../message/ee_enum_config) メッセージを直接送ることができます。

```cpp
size_t Editor_EnumConfig( HWND hwnd, LPWSTR pBuf, size_t cchBuf );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`cchBuf`

バッファーのサイズを文字単位で指定します。バッファーの最後には、ヌル文字 2 個分を確保する必要があります。0
を指定すると、必要なバッファーのサイズを取得します。

`pBuf`

構成の一覧を取得するバッファーを指定します。このバッファーに利用可能な構成がヌル文字で区切られて格納されます。最後の構成の後には、ヌル文字が 2
個格納されます。cchBuf に 0 を指定した場合は、pBuf を NULL に指定することができます。

## 戻り値

必要なバッファーのサイズが返されます。

## 例

次の例では、すべての構成の名前を表示します。名前はヌル文字で区切られています。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const size_t cch = Editor_EnumConfig( hwndView, NULL, 0 );
	std::vector<WCHAR> buf( cch + 1 );
	Editor_EnumConfig( hwndView, buf.data(), cch );

	std::wstring str;
	for( LPCWSTR p = buf.data(); *p; p += wcslen( p ) + 1 ){
		str += p;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 6.00 以上で利用できます。
