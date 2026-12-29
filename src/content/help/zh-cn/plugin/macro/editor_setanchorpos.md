# Editor\_SetAnchorPos

设置选区的原点。你能直接用该内联函数或明确地发送 [EE\_SET\_ANCHOR\_POS](../message/ee_set_anchor_pos) 消息。

```cpp
HRESULT Editor_SetAnchorPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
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
| POS\_CELL\_LOGICAL | CSV 单元格单位（逻辑坐标） |
| POS\_CELL\_VIEW | CSV 单元格单位（显示坐标） |

所有位置都从 0 开始。使用 POS\_CELL\_LOGICAL 和 POS\_CELL\_VIEW 时，`x` 是 CSV 的列，`y` 是行。

`pptPos`

指针指向一个指定选区原点的 [POINT\_PTR 结构](../structure/point_ptr)。

## 返回值

如果成功，返回 `S_OK`。如果 `pptPos` 为 NULL，或者指定了 POS\_CELL\_LOGICAL 或 POS\_CELL\_VIEW 但文档不处于 CSV 模式，返回 `E_INVALIDARG`。

## 示例

下面的示例将选区扩展到文档的开头。光标不会移动。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt = { 0, 0 };
	Editor_SetAnchorPos( hwndView, POS_LOGICAL_W, &pt );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 4.03 或之后的版本。
