# Editor\_GetCmdID

获得插件命令 ID。你能直接用该内联函数或明确地发送 [EE\_GET\_CMD\_ID](../message/ee_get_cmd_id)
消息。

```cpp
UINT Editor_GetCmdID( HWND hwnd, HINSTANCE hInstance );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`hInstance`

指定插件的实例句柄。

## 返回值

返回用于运行该插件的命令 ID。

## 示例

下面的示例显示该插件在 **插件** 菜单上的位置。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nID = Editor_GetCmdID( hwndView, EEGetInstanceHandle() );
	WCHAR sz[80];
	swprintf_s( sz, L"The command ID is %u. This is plug-in %u.", nID, nID - EEID_PLUG_IN1 + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
