# Editor\_GetSelStart

檢索選區的開始字元位置。您能直接用該內嵌函式或明確地發送 [EE\_GET\_SEL\_START](../message/ee_get_sel_start) 消息。

```cpp
void Editor_GetSelStart( HWND hwnd, int nLogical, POINT_PTR* pptPos );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nLogical`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| POS\_VIEW | 顯示坐標 |
| POS\_LOGICAL\_A | 邏輯坐標 (把雙位元組字元計為兩個) |
| POS\_LOGICAL\_W | 邏輯坐標 (把雙位元組字元計為一個) |
| POS\_CELL\_LOGICAL | CSV 儲存格單位 (邏輯坐標) |
| POS\_CELL\_VIEW | CSV 儲存格單位 (顯示坐標) |

`pptPos`

指標至一個會接收選區的開始字元位置的 [POINT\_PTR 結構](../structure/point_ptr)。

## 返回值

不使用返回值。
