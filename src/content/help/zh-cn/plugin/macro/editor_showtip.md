# Editor\_ShowTip

显示或隐藏工具提示。你能直接用该内联函数或明确地发送 [EE\_SHOW\_TIP](../message/ee_show_tip) 消息。

```cpp
void Editor_ShowTip( HWND hwnd, TIP_INFO* pTipInfo );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pTipInfo`

指针指向 [TIP\_INFO](../structure/tip_info) 结构。

## 返回值

不使用返回值。

## 示例

下面的示例在光标处显示工具提示。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	TIP_INFO ti = { 0 };
	ti.cbSize = sizeof( ti );
	ti.pszTip = L"This is a tooltip.";
	ti.nFlags = SHOW_TIP_CURRENT_CARET;
	Editor_ShowTip( hwndView, &ti );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 16.9 或之后的版本。
