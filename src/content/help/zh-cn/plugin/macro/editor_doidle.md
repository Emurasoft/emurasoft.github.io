# Editor\_DoIdle

刷新工具栏，窗口标题，标签页及其他。你能直接用该内联函数或明确地发送 [EE\_DO\_IDLE](../message/ee_do_idle) 消息。

```cpp
void Editor_DoIdle( HWND hwnd, BOOL bResetTab );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`bResetTab`

重置标签页。

## 返回值

不使用返回值。

## 示例

下面的示例插入数字 1 到 5，并在插入每个数字后刷新工具栏和标题。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	for( int i = 1; i <= 5; i++ ){
		WCHAR sz[20];
		swprintf_s( sz, L"%d ", i );
		Editor_InsertW( hwndView, sz );
		Editor_DoIdle( hwndView, FALSE );
		Sleep( 200 );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
