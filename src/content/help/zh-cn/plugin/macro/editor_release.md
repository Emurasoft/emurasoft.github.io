# Editor\_Release

递减插件的引用计数。你能直接用该内联函数或明确地发送 [EE\_RELEASE](../message/ee_release) 消息。

```cpp
int Editor_Release( HWND hwnd, HINSTANCE hInstance );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`hInstance`

指定插件的实例句柄。

## 返回值

返回值是递减之后插件的引用计数。如果返回值小于或等于零，指定的插件可以安全地从 EmEditor 上被卸载。

## 示例

下面的示例递增插件自身的引用计数，然后再递减。如果在一段时间内（例如线程运行期间）不能让 EmEditor 卸载插件，请使用此方法。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nRef = Editor_AddRef( hwndView, EEGetInstanceHandle() );   // 从现在起，插件必须保持加载状态
	const int nRef2 = Editor_Release( hwndView, EEGetInstanceHandle() );   // 现在又可以卸载插件了

	WCHAR sz[80];
	swprintf_s( sz, L"With the reference: %d, without it: %d", nRef, nRef2 );
	Editor_SetStatusW( hwndView, sz );
}
```
