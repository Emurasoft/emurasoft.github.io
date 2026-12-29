# Editor\_Info

実行中の EmEditor または現在アクティブなドキュメントに関する情報を取得または設定を行います。このインライン関数を使うか、または
[EE\_INFO メッセージ](../message/ee_info) を直接送ることができます。

```cpp
LRESULT Editor_Info( HWND hwnd, WPARAM nCmd, LPARAM lParam );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nCmd`

取得または設定する情報の種類を指定します。指定できるコマンドの一覧は、 [EE\_INFO メッセージ](../message/ee_info) を参照してください。

`lParam`

nCmd によって意味が異なります。

## 戻り値

nCmd によって意味が異なります。

## 例

次の例では、文書のパス、エンコード、改行コードを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	Editor_Info( hwndView, EI_GET_FILE_NAMEW, (LPARAM)szPath );
	const int nCP = (int)Editor_Info( hwndView, EI_GET_ENCODE, 0 );
	const int nNewline = (int)Editor_Info( hwndView, EI_GET_NEWLINE_CODE, 0 );

	LPCWSTR pszNewline = L"mixed";
	if( nNewline == FLAG_CR_AND_LF )  pszNewline = L"CR+LF";
	if( nNewline == FLAG_CR_ONLY )  pszNewline = L"CR";
	if( nNewline == FLAG_LF_ONLY )  pszNewline = L"LF";

	WCHAR sz[MAX_PATH + 100];
	swprintf_s( sz, L"Path: %s\nEncoding: %d\nNewline: %s", szPath, nCP, pszNewline );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 3.00 以上で利用できます。
