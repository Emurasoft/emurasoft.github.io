# Editor\_GetRef

检索一个指定插件的引用计数。你能直接用该内联函数或明确地发送 [EE\_GET\_REF](../message/ee_get_ref) 消息。

```cpp
int Editor_GetRef( HWND hwnd, ATOM atom );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`atom`

指定插件文件名（例如 `WordCount.dll`）的全局 atom (`GlobalAddAtom`)。如果插件不直接位于 PlugIns 文件夹中，请使用相对于该文件夹的路径。

## 返回值

返回值是一个指定插件的引用计数。如果返回值小于或等于零，指定的插件能从 EmEditor 上安全卸载。

## 示例

下面的示例显示 **字数统计** 插件的引用计数。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const ATOM atom = GlobalAddAtomW( L"WordCount.dll" );
	if( atom == 0 )  return;
	WCHAR sz[80];
	swprintf_s( sz, L"Reference number: %d", Editor_GetRef( hwndView, atom ) );
	GlobalDeleteAtom( atom );
	Editor_SetStatusW( hwndView, sz );
}
```
