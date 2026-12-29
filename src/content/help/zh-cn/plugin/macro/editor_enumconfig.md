# Editor\_EnumConfig

列举可用的配置。你能直接用该内联函数或明确地发送 [EE\_ENUM\_CONFIG](../message/ee_enum_config) 消息。

```cpp
size_t Editor_EnumConfig( HWND hwnd, LPWSTR pBuf, size_t cchBuf );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`cchBuf`

用字符数指定缓冲区大小。要注意的是两个空字符会被添加到配置列表末尾。如果指定的数值为 0，该消息会返回检索配置列表的必需大小。

`pBuf`

指定指针指向缓冲区来检索配置列表。在这个缓冲区内，由一个空字符分隔的可用的配置列表会被检索。两个空字符会被添加到配置列表末尾。如果 `cchBuf` 为 0，`pBuf` 可以是 NULL。

## 返回值

返回值是检索配置列表的必需大小。

## 示例

下面的示例显示所有配置的名称。各名称之间用空字符分隔。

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

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
