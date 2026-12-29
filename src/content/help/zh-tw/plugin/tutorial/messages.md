# 與巨集和外掛程式交換資料 (教學)

巨集和其他外掛程式可以呼叫您的外掛程式，向其傳送數字和字串，並取得傳回的數字。這樣一來，巨集就可以使用以 C++ 撰寫的程式碼。 {{win}}

## 回應訊息

訊息的編號和意義由您決定。以下的外掛程式支援兩個訊息。

```cpp
enum {
	MSG_GET_COUNT = 1,   // 傳回文件中符合該字串的數目
	MSG_INSERT_LIST = 2,   // 將字串中以逗號分隔的各個項目逐行插入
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
	return -1;   // 未知的訊息
}
```

請將這一行加入類別，取代傳回 0 的 `UserMessage` 函式：

```cpp
LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam );
```

字串只在呼叫期間有效。如果稍後還需要使用，請複製字串。

## 從巨集呼叫外掛程式

巨集會將訊息的編號和字串傳遞給 [`ExecutePlugin`](../../macro/editor/editor_executeplugin)。外掛程式必須位於「自訂外掛程式」對話方塊的清單中。

```javascript
n = editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 1, "TODO" );
alert( n );
editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 2, "apple,banana,cherry" );
```

如果 DLL 不在 EmEditor 的 `PlugIns` 資料夾中，請使用其完整路徑，並在旗標中加上 `eePluginAbsolutePath`。在這種情況下，下一個範例需要 `PLUGIN_FLAG_ABSOLUTE_PATH`。

## 從其他外掛程式呼叫外掛程式

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LONG_PTR nResult = 0;
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"MyPlugin.dll", PLUGIN_FLAG_USER_MSG, 1, (LPARAM)L"TODO", &nResult );
	if( FAILED( hr ) )  return;   // 例如 E_CANNOT_FIND_PLUGIN

	WCHAR sz[80];
	swprintf_s( sz, L"%Id matches", nResult );
	Editor_SetStatusW( hwndView, sz );
}
```

如果兩個外掛程式都是您自己的，`lParam` 可以是指向您自訂結構的指標。巨集只能傳遞字串。

## 從巨集取得文字

外掛程式也可以使用巨集完成部分工作，例如使用 JavaScript 的函式。巨集會使用 [`Interface.write`](../../macro/interface/write) 傳回文字。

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

## 另請參閱

- [執行命令和巨集 (教學)](commands)
- [EP\_USER\_MSG](../plugin_message/ep_user_msg)
- [Editor\_ExecPlugin](../macro/editor_execplugin)
- [Editor\_RunMacro](../macro/editor_runmacro)
- [在一個外掛程式中提供多個命令 (教學)](several_commands)
