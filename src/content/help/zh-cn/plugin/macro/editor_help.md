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

指定帮助页面相对于帮助顶层的路径，例如 `plugin/index.html`。不能使用完整的 URL。如果此参数为 NULL，则显示帮助的首页。

## 返回值

不使用返回值。

## 示例

下面的示例在 EmEditor 的帮助中打开插件参考。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Help( hwndView, L"plugin/index.html" );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
