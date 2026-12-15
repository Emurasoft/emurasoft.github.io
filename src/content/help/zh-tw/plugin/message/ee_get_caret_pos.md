# EE\_GET\_CARET\_POS

檢索目前的游標位置。您能明確地發送該消息或用 [Editor\_GetCaretPos](../macro/editor_getcaretpos) 內嵌函式。

```cpp
EE_GET_CARET_POS
wParam = (WPARAM) (int) nLogical;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## 參數

`nLogical`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| POS\_VIEW | 顯示坐標 |
| POS\_LOGICAL\_A | 邏輯坐標 (把雙位元組字元計為兩個) |
| POS\_LOGICAL\_W | 邏輯坐標 (把雙位元組字元計為一個) |
| POS\_CELL\_LOGICAL | CSV 儲存格單位 (邏輯坐標) |
| POS\_CELL\_VIEW | CSV 儲存格單位 (顯示坐標) |

使用 POS\_VIEW、POS\_LOGICAL\_A 或 POS\_LOGICAL\_W 時，也可以組合下列其中一個旗標。

| 值 | 含義 |
| --- | --- |
| POS\_WANT\_X | 返回游標位置的 x 坐標。 |
| POS\_WANT\_Y | 返回游標位置的 y 坐標。 |

`pptPos`

指標指向一個會接收目前的游標位置的 [POINT\_PTR 結構](../structure/point_ptr)。這個參數不能是 NULL。

## 返回值

如果 `nLogical` 包含 POS\_WANT\_X 或 POS\_WANT\_Y，返回值是游標位置的 x 或 y 坐標 (在快速檢視模式下為 0)。否則，不使用返回值。
