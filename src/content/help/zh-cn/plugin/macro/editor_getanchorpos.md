# Editor\_GetAnchorPos

检索选区的原点。你能直接用该内联函数或明确地发送 [EE\_GET\_ANCHOR\_POS](../message/ee_get_anchor_pos) 消息。

```cpp
void Editor_GetAnchorPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nLogical`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| POS\_VIEW | 显示坐标 |
| POS\_LOGICAL\_A | 逻辑坐标（把双字节字符计为两个） |
| POS\_LOGICAL\_W | 逻辑坐标（把双字节字符计为一个） |
| POS\_CELL\_LOGICAL | CSV 单元格单位（逻辑） |
| POS\_CELL\_VIEW | CSV 单元格单位（显示） |

所有位置都从 0 开始。使用 POS\_CELL\_LOGICAL 和 POS\_CELL\_VIEW 时，`x` 是 CSV 的列，`y` 是行。

`pptPos`

指针指向一个会接收选区原点的 [POINT\_PTR 结构](../structure/point_ptr)。如果没有选择任何内容，则返回光标位置。

## 返回值

不使用返回值。

## 示例

下面的示例将光标移动到开始选择的位置，并取消选择。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetAnchorPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 4.03 或之后的版本。
