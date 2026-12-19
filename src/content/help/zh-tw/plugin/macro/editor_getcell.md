# Editor\_GetCell

在指定的儲存格內檢索 Unicode 文字。您能用該內嵌函式或明確地發送
[EE\_GET\_CELL](../message/ee_get_cell) 消息。

```cpp
UINT_PTR Editor_GetCell( HWND hwnd, GET_CELL_INFO* pGetCellInfo, LPWSTR szString );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pGetCellInfo`

指標指向 [GET\_CELL\_INFO](../structure/get_cell_info) 結構。

`szString`

指標指向要接收文字的緩衝區。

## 返回值

無論 _pGetCellInfo->cch_ 是否為零，返回值都是一個緩衝區能接收文字的必需的大小，以字元為單位。如果 _pGetCellInfo->iColumn_ 是 -1，返回值是欄數，如果文件不是 CSV 模式，則為 0。
