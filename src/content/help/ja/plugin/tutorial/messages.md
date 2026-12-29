# マクロやほかのプラグインとデータをやり取りする (チュートリアル)

マクロやほかのプラグインは、作成したプラグインを呼び出して数値と文字列を渡し、結果を数値で受け取ることができます。これにより、C++ で書いたコードをマクロで使用できます。 {{win}}

## メッセージに応答する

メッセージの番号とその意味は、自由に決めることができます。次のプラグインは、2 つのメッセージに対応しています。

```cpp
enum {
	MSG_GET_COUNT = 1,   // 文書内で文字列に一致する数を返す
	MSG_INSERT_LIST = 2,   // コンマで区切られた文字列の各項目を 1 行ずつ挿入する
};

LRESULT CMyFrame::UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )
{
	LPCWSTR psz = (LPCWSTR)lParam;
	if( psz == NULL || *psz == 0 )  return -1;

	switch( wParam ){
	case MSG_GET_COUNT:
	{
		UINT64 nCount = 0;
		Editor_FindReplace( hwndView, FLAG_FIND_COUNT | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, psz, NULL, &nCount, NULL );
		return (LRESULT)nCount;
	}
	case MSG_INSERT_LIST:
	{
		std::wstring str;
		for( LPCWSTR p = psz; *p; p++ )  str += ( *p == L',' ) ? L'\n' : *p;
		Editor_InsertW( hwndView, str.c_str(), true );
		return 0;
	}
	}
	return -1;   // 不明なメッセージ
}
```

クラスにある、0 を返す `UserMessage` 関数を、次の行に置き換えます。

```cpp
LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam );
```

文字列は、呼び出しの間だけ有効です。後で必要な場合は、コピーしてください。

## マクロからプラグインを呼び出す

マクロでは、メッセージの番号と文字列を [`ExecutePlugin`](../../macro/editor/editor_executeplugin) に渡します。プラグインは、\[プラグインの設定\] ダイアログ ボックスの一覧に追加されている必要があります。

```javascript
n = editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 1, "TODO" );
alert( n );
editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 2, "apple,banana,cherry" );
```

DLL が EmEditor の `PlugIns` フォルダーにない場合は、完全パスを指定し、フラグに `eePluginAbsolutePath` を追加します。次の例では、`PLUGIN_FLAG_ABSOLUTE_PATH` を追加します。

## 別のプラグインからプラグインを呼び出す

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LONG_PTR nResult = 0;
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"MyPlugin.dll", PLUGIN_FLAG_USER_MSG, 1, (LPARAM)L"TODO", &nResult );
	if( FAILED( hr ) )  return;   // E_CANNOT_FIND_PLUGIN など

	WCHAR sz[80];
	swprintf_s( sz, L"%Id matches", nResult );
	Editor_SetStatusW( hwndView, sz );
}
```

両方のプラグインを自分で作成している場合は、`lParam` に独自の構造体へのポインターを指定することもできます。マクロから渡すことができるのは、文字列だけです。

## マクロから文字列を受け取る

JavaScript の関数を使用する場合など、処理の一部をプラグインからマクロに任せることもできます。マクロは、[`Interface.write`](../../macro/interface/write) で文字列を返します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	HGLOBAL hResult = NULL;
	const HRESULT hr = Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL,
		L"Interface.write( new Date( 2026, 0, 31 ).getDate() + \" \" + document.selection.Text.toUpperCase() );", NULL, NULL, NULL, &hResult );
	if( hr == S_OK && hResult != NULL ){
		LPCWSTR psz = (LPCWSTR)GlobalLock( hResult );
		if( psz != NULL ){
			Editor_InsertW( hwndView, psz, true );
			GlobalUnlock( hResult );
		}
	}
	if( hResult != NULL )  GlobalFree( hResult );
}
```

## 関連項目

- [コマンドとマクロを実行する (チュートリアル)](commands)
- [EP\_USER\_MSG](../plugin_message/ep_user_msg)
- [Editor\_ExecPlugin](../macro/editor_execplugin)
- [Editor\_RunMacro](../macro/editor_runmacro)
- [1 つのプラグインに複数のコマンドを用意する (チュートリアル)](several_commands)
