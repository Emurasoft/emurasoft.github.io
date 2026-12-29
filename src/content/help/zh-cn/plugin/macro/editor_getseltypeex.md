# Editor\_GetSelTypeEx

获得选区状态的类型。你能直接用该内联函数或明确地发送 [EE\_GET\_SEL\_TYPE](../message/ee_get_sel_type) 消息。

```cpp
int Editor_GetSelTypeEx( HWND hwnd, BOOL bNeedAlways );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`bNeedAlways`

如果参数是 TRUE，即使没有选择任何内容，EE\_GET\_SEL\_TYPE 也会返回选区状态的类型。如果参数是 FALSE，没有选择任何内容时，EE\_GET\_SEL\_TYPE 会返回 SEL\_TYPE\_NONE。如果此参数为 TRUE，则不会返回 SEL\_TYPE\_NONE；没有选择任何内容时，类型通常是 SEL\_TYPE\_CHAR。要了解是否选择了文本，请检查 SEL\_TYPE\_SELECTED。

## 返回值

返回一个下列值的组合。SEL\_TYPE\_NONE，SEL\_TYPE\_CHAR，SEL\_TYPE\_LINE，和 SEL\_TYPE\_BOX 不能被组合。SEL\_TYPE\_KEYBOARD，SEL\_TYPE\_KEEP，SEL\_TYPE\_MULTI 和 SEL\_TYPE\_SELECTED 能与其他值组合。用 `(nSelType & SEL_TYPE_MASK)` 可以检索不含这些值的类型。如果 bNeedAlways 是 TRUE，并且选择了文本，则返回与 SEL\_TYPE\_SELECTED 进行逻辑或运算的值。如果 bNeedAlways 是 FALSE，不会使用 SEL\_TYPE\_SELECTED。

在单元格选择模式下，如果没有正在编辑的单元格，则不会报告所选单元格：类型与没有选择任何内容时相同。要检索所选单元格，请使用带有 POS\_CELL\_LOGICAL 的 [Editor\_GetSelStart](editor_getselstart) 和 [Editor\_GetSelEnd](editor_getselend)。

| 值 | 含义 |
| --- | --- |
| SEL\_TYPE\_NONE | 没有选择任何内容。 |
| SEL\_TYPE\_CHAR | 字符被选择。 |
| SEL\_TYPE\_LINE | 行被选择。 |
| SEL\_TYPE\_BOX | 存在垂直选区。 |
| SEL\_TYPE\_KEYBOARD | 用键盘选择。 |
| SEL\_TYPE\_KEEP | 移动光标时保持选区。 |
| SEL\_TYPE\_MULTI | 存在多个选区。 |
| SEL\_TYPE\_SELECTED | 已选择 (当 bNeedAlways = TRUE)。 |

## 示例

下面的示例显示选区的类型、是否使用键盘选择，以及是否为多重选择。如果指定 TRUE，即使选区为空，也会获取类型。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nType = Editor_GetSelTypeEx( hwndView, TRUE );
	WCHAR sz[80];
	swprintf_s( sz, L"Type: %d, with the keyboard: %s, multiple: %s", nType & SEL_TYPE_MASK, ( nType & SEL_TYPE_KEYBOARD ) ? L"Yes" : L"No", ( nType & SEL_TYPE_MULTI ) ? L"Yes" : L"No" );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 3.00 或之后的版本。然而，bNeedAlways 支持 EmEditor 5.00 或之后的版本。在 5.00 之前的版本中，bNeedAlways 被假定为 FALSE。
