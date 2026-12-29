# Editor\_ShowOutline

显示或隐藏大纲。你能直接用该内联函数或明确地发送 [EE\_SHOW\_OUTLINE](../message/ee_show_outline) 消息。

```cpp
void Editor_ShowOutline( HWND hwnd, WPARAM nFlags );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nFlags`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| SHOW\_OUTLINE\_SHOW | 显示大纲。 |
| SHOW\_OUTLINE\_HIDE | 隐藏大纲。 |

## 返回值

不使用返回值。

如果文档以基于磁盘的模式打开（EI\_IS\_LARGE\_DOC 返回 TRUE）或处于快速查看模式，则不执行任何操作。

此设置不会被保存。激活另一个文档时，EmEditor 会重新使用该文档的配置中的设置。要保持大纲，请在 EVENT\_DOC\_SEL\_CHANGED 中调用此函数。

## 示例

下面的示例显示大纲导航，并在再次运行插件时将其隐藏。

```cpp
static bool s_bShow = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bShow = !s_bShow;
	Editor_ShowOutline( hwndView, s_bShow ? SHOW_OUTLINE_SHOW : SHOW_OUTLINE_HIDE );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
