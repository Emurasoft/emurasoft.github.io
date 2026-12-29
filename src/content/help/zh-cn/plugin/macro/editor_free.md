# Editor\_Free

释放一个指定的插件。你能直接用该内联函数或明确地发送 [EE\_FREE](../message/ee_free) 消息。

EmEditor 不会检查插件的引用计数。如果其他插件可能正在使用该插件，请先用 [EE\_GET\_REF](../message/ee_get_ref) 检查引用计数。插件不得释放自身。

```cpp
BOOL Editor_Free( HWND hwnd, ATOM atom );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`atom`

指定插件文件名（例如 `WordCount.dll`）的全局 atom (`GlobalAddAtom`)。如果插件不直接位于 PlugIns 文件夹中，请使用相对于该文件夹的路径。

## 返回值

如果插件被释放，返回值是 TRUE。如果插件没有被释放，返回值是 FALSE。

## 示例

下面的示例在没有其他插件使用时释放插件 WordCount.dll。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const ATOM atom = GlobalAddAtomW( L"WordCount.dll" );
	if( Editor_GetRef( hwndView, atom ) <= 0 ){   // 没有其他插件使用它
		const BOOL b = Editor_Free( hwndView, atom );
		Editor_SetStatusW( hwndView, b ? L"The plug-in was freed." : L"The plug-in is not loaded." );
	}
	GlobalDeleteAtom( atom );
}
```
