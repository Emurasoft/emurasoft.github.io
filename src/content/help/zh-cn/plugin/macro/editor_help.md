# Editor\_Help

显示帮助中的指定页面。你能直接用该内联函数或明确地发送 [EE\_HELP](../message/ee_help)
消息。

```cpp
void Editor_Help( HWND hwnd, LPCWSTR szPageURL );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`szPageURL`

指定要显示的帮助页面的 URL。

## 返回值

不使用返回值。

## 示例

下面的示例使用 EmEditor 显示帮助时所用的设置打开网页。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Help( hwndView, L"https://www.emeditor.com/" );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
