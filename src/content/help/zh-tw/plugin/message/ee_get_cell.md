# EE\_GET\_CELL

在指定儲存格內檢索 Unicode 文字。您能明確地傳送這條訊息或用 [Editor\_GetCell](../macro/editor_getcell) 內嵌函式。

```cpp
EE_GET_CELL
wParam = (WPARAM) (GET_CELL_INFO*) pGetCellInfo;
lParam = (LPARAM) (LPWSTR) szString;
```

## 參數

`pGetCellInfo`

指標指向 [GET\_CELL\_INFO](../structure/get_cell_info) 結構。

`szString`

指標指向要接收文字的緩衝區。

## 返回值

無論 _pGetCellInfo->cch_ 是否為零，返回值都是一個緩衝區能接收文字的必需的大小，以字元為單位。如果 _pGetCellInfo->iColumn_ 是 -1，返回值是欄數，如果文件不是 CSV 模式，則為 0。如果行或欄不存在，返回值為 0。在快速檢視模式中，只會計算到目前為止已顯示過的欄，而無法檢索其他欄。如果緩衝區太小，文字會被截斷。在 26.5.3 和更早的版本中，如果指定了 CELL\_INCLUDE\_QUOTES 或 CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER，此時文字為空。

## 支援版本

支援 Version 14.7 或之後的版本。
