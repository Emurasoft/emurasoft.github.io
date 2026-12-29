# Editor\_GetColor

检索指定部分的文本、背景颜色以及样式。你能直接用该内联函数或明确地发送 [EE\_GET\_COLOR](../message/ee_get_color) 消息。

```cpp
BOOL Editor_GetColor( HWND hwnd, BOOL bFind, UINT nIndex, COLORREF* pclrText, COLORREF* pclrBack, int* pnAttr );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`bFind`

如果检索的是查找的颜色，指定 TRUE；如果检索的是其他部分的颜色，指定 FALSE。

`nIndex`

指定要检索颜色的索引。如果 bFind 是 FALSE，索引必须小于 MAX\_SMART\_COLOR。如果 bFind 是 TRUE，索引 0 表示查找的颜色，1 或更大的索引表示高亮显示的搜索字符串的颜色。

`pclrText`

指定一个指针来检索文本颜色。它可以是一个 RGB 值或下列的值之一。

| 值 | 含义 |
| --- | --- |
| DEFAULT\_COLOR | 使用 Windows 系统颜色。 |
| TRANSPARENT\_COLOR | 颜色透明。 |

`pclrBack`

指定一个指针来检索背景颜色。它可以是一个 RGB 值或下列的值之一。

| 值 | 含义 |
| --- | --- |
| DEFAULT\_COLOR | 使用 Windows 系统颜色。 |
| TRANSPARENT\_COLOR | 颜色透明。 |

`pnAttr`

指定一个要检索样式的指针。它可以是下列的值之一。

| 值 | 含义 |
| --- | --- |
| SMART\_COLOR\_FONT\_NORMAL | 字体为标准。 |
| SMART\_COLOR\_FONT\_UNDERLINE | 字体带下划线。 |
| SMART\_COLOR\_FONT\_BOLD | 字体是粗体。 |
| SMART\_COLOR\_FONT\_ITALIC | 字体是斜体。 |
| SMART\_COLOR\_FONT\_WIGGLY | 字体带波形线。 |
| SMART\_COLOR\_FONT\_DOTTED | 如果是线条，指定的线条为虚线。 |
| SMART\_COLOR\_FONT\_THICK\_LINE | 如果是线条，指定的线条为粗线。 |

## 返回值

如果成功，返回值是 TRUE；如果失败，返回值是 FALSE。

## 示例

下面的示例显示配置中正常文本的颜色。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLORREF clrText, clrBack;
	int nAttr;
	if( !Editor_GetColor( hwndView, FALSE, SMART_COLOR_NORMAL, &clrText, &clrBack, &nAttr ) )  return;
	if( clrText == DEFAULT_COLOR )  clrText = GetSysColor( COLOR_WINDOWTEXT );
	if( clrBack == DEFAULT_COLOR )  clrBack = GetSysColor( COLOR_WINDOW );
	WCHAR sz[80];
	swprintf_s( sz, L"Text: #%02X%02X%02X, Background: #%02X%02X%02X", GetRValue( clrText ), GetGValue( clrText ), GetBValue( clrText ), GetRValue( clrBack ), GetGValue( clrBack ), GetBValue( clrBack ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 14.4 或之后的版本。
