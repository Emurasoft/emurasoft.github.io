# Editor\_Redraw

在 EmEditor 中允许或禁止重绘变更。你能直接用该内联函数或明确地发送
[EE\_REDRAW](../message/ee_redraw) 消息。

```cpp
void Editor_Redraw( HWND hwnd, BOOL bRedraw );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`bRedraw`

指定重绘状态。如果该参数是 TRUE，内容会在发生变更之后被重绘。如果该参数是 FALSE，内容将不能在发生变更之后被重绘。如果没有停止重绘，指定 TRUE 不会执行任何操作。调用次数不会累计：一次使用 TRUE 的调用会结束之前所有使用 FALSE 的调用。

## 返回值

不使用返回值。

## 示例

下面的示例插入 1,000 行。在插入所有行之前不会重绘窗口，因此速度更快。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Redraw( hwndView, FALSE );
	for( int i = 1; i <= 1000; i++ ){
		WCHAR sz[40];
		swprintf_s( sz, L"Line %d\r\n", i );
		Editor_InsertW( hwndView, sz );
	}
	Editor_Redraw( hwndView, TRUE );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
