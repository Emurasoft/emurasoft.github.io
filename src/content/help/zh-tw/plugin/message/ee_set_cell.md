# EE\_SET\_CELL

在指定儲存格內設定文字。您能明確地發送這條消息或用 [Editor\_SetCell](../macro/editor_setcell) 內嵌函式。

```cpp
EE_SET_CELL
wParam = (WPARAM) (GET_CELL_INFO*) pGetCellInfo;
lParam = (LPARAM) (LPWSTR) szString;
```

## 參數

`pGetCellInfo`

指標指向 [GET\_CELL\_INFO](../structure/get_cell_info) 結構。

`szString`

指標指向要在儲存格內設定的字串。

## 返回值

如果成功，返回值為零或正數值，如果失敗，返回負數值。
