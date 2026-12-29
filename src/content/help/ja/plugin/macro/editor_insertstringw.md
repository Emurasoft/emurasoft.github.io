# Editor\_InsertStringW

カーソル位置にUnicode文字列を挿入または上書きします。現在のプロパティの設定により、挿入または既存の文字列を上書きします。このインライン関数を使うか、または
[EE\_INSERT\_STRINGWメッセージ](../message/ee_insert_stringw) を直接送ることができます。

```cpp
void Editor_InsertStringW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szString`

挿入する文字列を指定します。

`bKeepDestReturnType`

挿入先の改行コード （CR のみ、LF のみ、または CR + LF) が保持されることを指定します。このパラメーターが省略されると、EmEditor は szString のパラメーターで指定された改行コードを保持します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、選択した文字列を二重引用符で囲みます。上書きモードでは、選択範囲の後ろの文字も上書きされます。常に挿入するには、[Editor\_InsertW](editor_insertw) を使用してください。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 何も選択されていない
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	const std::wstring str = std::wstring( L"\"" ) + buf.data() + L"\"";
	Editor_InsertStringW( hwndView, str.c_str() );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
