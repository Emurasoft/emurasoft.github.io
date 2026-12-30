# Editor\_SetCaretPosEx

移动光标位置并且选择性地扩展选区。你能直接用该内联函数或明确地发送 [EE\_SET\_CARET\_POS](../message/ee_set_caret_pos) 消息。

```cpp
HRESULT Editor_SetCaretPosEx( HWND hwnd, int nLogical, POINT_PTR* pptPos, BOOL bExtend );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nLogical`

指定 POS\_VIEW、POS\_LOGICAL\_\* 和 POS\_CELL\_\* 值之一。可以与 POS\_SCROLL\_\* 值组合。

| 值 | 含义 |
| --- | --- |
| POS\_VIEW | 显示坐标 |
| POS\_LOGICAL\_A | 逻辑坐标（把双字节字符计为两个） |
| POS\_LOGICAL\_W | 逻辑坐标（把双字节字符计为一个） |
| POS\_CELL\_LOGICAL | CSV 单元格单位（逻辑坐标） |
| POS\_CELL\_VIEW | CSV 单元格单位（显示坐标） |
| POS\_SCROLL\_ALWAYS | 与 POS\_SCROLL\_CENTER 或 POS\_SCROLL\_TOP 一起使用。即使新的光标位置已经可见，也会滚动。在 26.5.3 及更早的版本中，POS\_SCROLL\_CENTER 与此标志一起使用时，会将光标位置移动到窗口顶部（快速查看模式除外）。 |
| POS\_SCROLL\_CENTER | 光标位置向窗口中心靠近。 |
| POS\_SCROLL\_DONT\_CARE | 以最小的滚动量显示光标位置。 |
| POS\_SCROLL\_TOP | 光标位置成为窗口的顶部。 |

所有位置都从 0 开始。使用 POS\_CELL\_LOGICAL 和 POS\_CELL\_VIEW 时，`x` 是 CSV 的列，`y` 是行。

`pptPos`

指针指向一个指定光标位置的 [POINT\_PTR 结构](../structure/point_ptr)。

`bExtend`

决定是否要延伸当前选区。如果 `bExtend` 是 TRUE，那么选区活动尾端会移动到指定位置，而定位端仍会呆在原来的位置。否则，两端都会被移动到指定的位置。

## 返回值

如果成功，返回 `S_OK`。如果指定了 POS\_CELL\_LOGICAL 或 POS\_CELL\_VIEW，但文档不处于 CSV 模式，返回 `E_INVALIDARG`。如果指定的行不存在，光标不会移动，但会返回 `S_OK`。此时如果指定了 POS\_CELL\_LOGICAL 或 POS\_CELL\_VIEW，除了快速查看模式以外，光标会移动到最后一行。

## 示例

下面的示例选择当前行的前 3 个字符。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	pt.x = 0;
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
	pt.x = 3;
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );   // TRUE 会扩展选区
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 4.03 或之后的版本。然而，POS\_SCROLL\_DONT\_CARE，POS\_SCROLL\_CENTER，以及 POS\_SCROLL\_TOP 标志支持 EmEditor 6.00 或之后的版本。POS\_SCROLL\_ALWAYS 支持 EmEditor 7.00.4 或之后的版本。
