# Editor\_SetSelTypeEx

设置选区状态的类型。你能直接用该内联函数或明确地发送
[EE\_SET\_SEL\_TYPE 消息](../message/ee_set_sel_type)。

```cpp
void Editor_SetSelTypeEx( HWND hwnd, BOOL bNeedAlways, UINT nSelType );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`bNeedAlways`

如果该参数是 TRUE，你能设置选区状态的类型即使没有选取任何文本。如果该参数是 FALSE，SEL\_TYPE\_NONE 将会取消对选择部分的选取。

`nSelType`

你能指定一个下列值的组合。然而，SEL\_TYPE\_NONE，SEL\_TYPE\_CHAR，SEL\_TYPE\_LINE，SEL\_TYPE\_BOX 不能相互组合。其中每个值都可以与 SEL\_TYPE\_KEYBOARD 或 SEL\_TYPE\_KEEP 组合使用。

| 值 | 含义 |
| --- | --- |
| SEL\_TYPE\_NONE | 没有选择。 |
| SEL\_TYPE\_CHAR | 流选择模式。 |
| SEL\_TYPE\_LINE | 行选择模式。 |
| SEL\_TYPE\_BOX | 垂直选择模式。 |
| SEL\_TYPE\_KEYBOARD | 指定键盘选择模式。这个值能与另一个值进行组合。 |
| SEL\_TYPE\_KEEP | 在光标键移动光标时保留选区，而选区不随光标移动，就像再次选择 **选择字符** 或 **选择行** 时一样。该值仅在启用多重选择时有效，如果同时指定了 SEL\_TYPE\_KEYBOARD，则忽略该值。 |

## 返回值

不使用。

## 示例

下面的示例以行选择模式选择当前行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_VIEW, &pt );
	Editor_SetSelTypeEx( hwndView, TRUE, SEL_TYPE_LINE | SEL_TYPE_KEYBOARD );
	pt.y++;
	Editor_SetCaretPosEx( hwndView, POS_VIEW, &pt, TRUE );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 5.00 或之后的版本。
