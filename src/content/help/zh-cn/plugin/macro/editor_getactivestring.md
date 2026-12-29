# Editor\_GetActiveString

检索活动字符串。你能用这个内联函数或明确地发送 [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) 消息。

```cpp
int Editor_GetActiveString( HWND hwnd, ACTIVE_STRING_INFO* pInfo );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pInfo`

指针指向 [ACTIVE\_STRING\_INFO](../structure/active_string_info) 结构。

## 返回值

返回要检索包含终止 NULL 字符的活动字符串所需的缓冲区字符数。

## 示例

下面的示例显示光标处的字符串，例如单词或链接。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[1024] = { 0 };
	ACTIVE_STRING_INFO asi = { 0 };
	asi.cbSize = sizeof( asi );
	asi.pBuf = sz;
	asi.cchBuf = _countof( sz );
	Editor_GetActiveString( hwndView, &asi );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 16.9 或之后的版本。
