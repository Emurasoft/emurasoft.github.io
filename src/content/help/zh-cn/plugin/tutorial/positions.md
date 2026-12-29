# 文本中的位置 (教程)

位置是一个 `POINT_PTR`，其中 `x` 是列，`y` 是行。两者都从 0 开始。在[宏](../../macro/index)中，它们从 1 开始。 {{win}}

## 坐标的种类

| 坐标 | 常数 | 含义 |
| --- | --- | --- |
| 逻辑坐标 | `POS_LOGICAL_W` | 文档中的行和字符。与自动换行无关。处理文本本身时请使用这种坐标。 |
| 显示坐标 | `POS_VIEW` | 屏幕上的行和列。自动换行后的每个部分都是一行，一个制表符占多列。 |
| 设备坐标 | | 窗口中的像素。 |

函数 [`Editor_LogicalToView`](../macro/editor_logicaltoview)、[`Editor_ViewToLogical`](../macro/editor_viewtological)、[`Editor_ViewToDev`](../macro/editor_viewtodev) 和 [`Editor_DevToView`](../macro/editor_devtoview) 用于在各种坐标之间转换。[`Editor_LogicalToSerial`](../macro/editor_logicaltoserial) 返回从文档开头算起的字符数。

`x` 以 UTF-16 单位计数。表情符号和一些罕见的字符占两个单位，因此不要将光标放在这两个单位之间。

## 读取光标位置

下面的示例显示光标的位置。插件的位置从 0 开始，因此示例会加上 1。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"Line %Id, Column %Id", pt.y + 1, pt.x + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

## 移动光标

下面的示例将光标移动到最后一行的开头。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	pt.x = 0;
	pt.y = Editor_GetLines( hwndView, POS_LOGICAL_W ) - 1;
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

## 读取选区

下面的示例显示选区的第一行和最后一行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptStart, ptEnd;
	Editor_GetSelStart( hwndView, POS_LOGICAL_W, &ptStart );
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &ptEnd );
	if( ptEnd.x == 0 && ptEnd.y > ptStart.y )  ptEnd.y--;   // 选区以上一行的换行符结束
	WCHAR sz[80];
	swprintf_s( sz, L"The selection is from line %Id to line %Id.", ptStart.y + 1, ptEnd.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

## 大文件

在大文件中，行号和列号可能大于 20 亿。对于行和位置，请使用 `INT_PTR`、`UINT_PTR` 和 `POINT_PTR` 类型，而不要使用 `int`。

## 另请参阅

- [处理行 (教程)](lines)
- [Editor\_GetCaretPos](../macro/editor_getcaretpos)
- [POINT\_PTR](../structure/point_ptr)
- [处理选区 (教程)](selections)
- [插件参考中的术语](../terms)
