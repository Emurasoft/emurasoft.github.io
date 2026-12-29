# Editor\_SetModified

变更文本的修改状态。你能直接用该内联函数或明确地发送 [EE\_SET\_MODIFIED](../message/ee_set_modified) 消息。

```cpp
void Editor_SetModified( HWND hwnd, BOOL bModified );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`bModified`

TRUE，把状态变更为修改过，或 FALSE，把状态变更为未经修改。

## 返回值

不使用返回值。

## 示例

下面的示例在文档的开头插入一行，但不改变修改状态。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bModified = Editor_GetModified( hwndView );
	POINT_PTR pt = { 0, 0 };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_InsertW( hwndView, L"-- For review only --\r\n" );
	Editor_SetModified( hwndView, bModified );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
