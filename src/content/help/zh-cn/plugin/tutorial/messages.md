# 与宏和其他插件交换数据 (教程)

宏和其他插件可以调用你的插件，向它发送一个数字和一个字符串，并获得一个返回的数字。这样，宏就可以使用以 C++ 编写的代码。 {{win}}

## 响应消息

消息的编号及其含义由你决定。下面的插件可以识别两条消息。

```cpp
enum {
	MSG_GET_COUNT = 1,   // 返回文档中该字符串的匹配数
	MSG_INSERT_LIST = 2,   // 将字符串中以逗号分隔的各个项目分别插入一行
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
	return -1;   // 未知的消息
}
```

将以下行添加到类中，以替换返回 0 的函数 `UserMessage`：

```cpp
LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam );
```

字符串仅在调用期间有效。如果以后还需要，请将其复制。

## 从宏中调用插件

宏将消息的编号和字符串传递给 [`ExecutePlugin`](../../macro/editor/editor_executeplugin)。该插件必须在“自定义插件”对话框的列表中。

```javascript
n = editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 1, "TODO" );
alert( n );
editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 2, "apple,banana,cherry" );
```

如果 DLL 不在 EmEditor 的 `PlugIns` 文件夹中，请使用其完整路径，并在标志中加上 `eePluginAbsolutePath`。在这种情况下，下一个示例需要 `PLUGIN_FLAG_ABSOLUTE_PATH`。

## 从其他插件中调用插件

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

如果两个插件都是你自己的，`lParam` 可以是指向你自己定义的结构的指针。宏只能传递字符串。

## 从宏中获取文本

插件也可以用宏来完成自己的一部分工作，例如使用 JavaScript 的函数。宏用 [`Interface.write`](../../macro/interface/write) 返回文本。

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

## 另请参阅

- [运行命令和宏 (教程)](commands)
- [EP\_USER\_MSG](../plugin_message/ep_user_msg)
- [Editor\_ExecPlugin](../macro/editor_execplugin)
- [Editor\_RunMacro](../macro/editor_runmacro)
- [一个插件中的多个命令 (教程)](several_commands)
