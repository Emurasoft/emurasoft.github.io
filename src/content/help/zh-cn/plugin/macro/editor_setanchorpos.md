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

`pptPos`

指针指向一个指定选区原点的 [POINT\_PTR 结构](../structure/point_ptr)。

## 返回值

如果成功，返回 `S_OK`。如果 `pptPos` 为 NULL 或指定的单元格位置无效，返回 `E_INVALIDARG`。

## 支持版本

支持 EmEditor Professional 4.03 或之后的版本。
