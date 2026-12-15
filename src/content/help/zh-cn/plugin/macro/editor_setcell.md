# Editor\_SetCell

在指定的单元格中设置文本。你能用该内联函数或明确地发送
[EE\_SET\_CELL](../message/ee_set_cell) 消息。

```cpp
HRESULT Editor_SetCell( HWND hwnd, GET_CELL_INFO* pCellInfo, LPCWSTR szString );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pCellInfo`

指针指向 [GET\_CELL\_INFO](../structure/get_cell_info) 结构。

`szString`

指定要设置的字符串。

## 返回值

如果成功，返回值为零或正数值，如果失败，返回负数值。
