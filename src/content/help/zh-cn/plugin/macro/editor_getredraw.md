# Editor\_GetRedraw

检索在 EmEditor 中允许或禁止重绘变更的标志。你能直接用该内联函数或明确地发送
[EE\_GET\_REDRAW](../message/ee_get_redraw) 消息。

```cpp
BOOL Editor_GetRedraw( HWND hwnd );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

## 返回值

如果变更会被重绘，返回值是 TRUE。如果变更不会被重绘，返回值是 FALSE。

## 示例

下面的示例仅在尚未停止重绘时才停止重绘，并在最后恢复到之前的状态。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bRedraw = Editor_GetRedraw( hwndView );
	if( bRedraw )  Editor_Redraw( hwndView, FALSE );
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
	if( bRedraw )  Editor_Redraw( hwndView, TRUE );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 5.00 或之后的版本。
