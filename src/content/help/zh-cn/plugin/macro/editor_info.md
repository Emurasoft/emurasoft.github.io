# Editor\_Info

检索或设置用于 EmEditor 的信息参数之一的值。你能直接用该内联函数或明确地发送
[EE\_INFO](../message/ee_info) 消息。

```cpp
LRESULT Editor_Info( HWND hwnd, WPARAM nCmd, LPARAM lParam );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nCmd`

指定要检索或设置的参数。命令条目请参考 [EE\_INFO](../message/ee_info) 消息。

`lParam`

取决于指定的参数。

## 返回值

取决于指定的参数。

## 示例

下面的示例显示文档的路径、编码和换行符类型。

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

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 3.00 或之后的版本。
