# Editor\_GetSelType

获得选区状态的类型。你能直接用该内联函数或明确地发送 [EE\_GET\_SEL\_TYPE](../message/ee_get_sel_type) 消息。

```cpp
int Editor_GetSelType( HWND hwnd );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

## 返回值

返回一个下列值的组合。SEL\_TYPE\_NONE，SEL\_TYPE\_CHAR，SEL\_TYPE\_LINE，和 SEL\_TYPE\_BOX 不能相互组合。SEL\_TYPE\_KEYBOARD，SEL\_TYPE\_KEEP，和 SEL\_TYPE\_MULTI 能与其他值组合。使用 `(nSelType & SEL_TYPE_MASK)` 可以获得不含这些值的类型。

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

## 示例

下面的示例显示选区的类型。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR psz = L"No selection";
	switch( Editor_GetSelType( hwndView ) & SEL_TYPE_MASK ){
	case SEL_TYPE_CHAR:  psz = L"Characters";  break;
	case SEL_TYPE_LINE:  psz = L"Lines";  break;
	case SEL_TYPE_BOX:   psz = L"Vertical selection";  break;
	}
	MessageBoxW( hwndView, psz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 3.00 或之后的版本。
