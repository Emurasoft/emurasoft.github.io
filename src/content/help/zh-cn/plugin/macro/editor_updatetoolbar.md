# Editor\_UpdateToolbar

在工具栏中更新一个按钮的状态。你能直接用该内联函数或明确地发送 [EE\_UPDATE\_TOOLBAR](../message/ee_update_toolbar) 消息。

```cpp
void Editor_UpdateToolbar( HWND hwnd, UINT nCmdID );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nCmdID`

指定按钮的命令 ID。无论此值如何，EmEditor 都会更新所有工具栏按钮的状态。

## 返回值

不使用返回值。

## 示例

下面的示例将插件变为可打开和关闭的命令。状态改变后，EmEditor 会再次调用 `QueryStatus` 来更新按钮。

```cpp
static bool s_bOn = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bOn = !s_bOn;
	Editor_UpdateToolbar( hwndView, EEGetCmdID() );
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bOn;
	return TRUE;
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
