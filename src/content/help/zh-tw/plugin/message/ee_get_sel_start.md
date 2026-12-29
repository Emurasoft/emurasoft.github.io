# EE\_GET\_SEL\_START

檢索選取範圍的開始字元位置。您能明確地傳送該訊息或用
[Editor\_GetSelStart](../macro/editor_getselstart)
內嵌函式。

```cpp
EE_GET_SEL_START
wParam = (WPARAM) (int) nLogical;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## 參數

`nLogical`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| POS\_VIEW | 顯示座標 |
| POS\_LOGICAL\_A | 邏輯座標 (把雙位元組字元計為兩個) |
| POS\_LOGICAL\_W | 邏輯座標 (把雙位元組字元計為一個) |
| POS\_CELL\_LOGICAL | CSV 儲存格單位 (邏輯座標) |
| POS\_CELL\_VIEW | CSV 儲存格單位 (顯示座標) |

所有位置都從 0 開始。使用 POS\_CELL\_LOGICAL 和 POS\_CELL\_VIEW 時，`x` 是 CSV 的欄，`y` 是行。

`pptPos`

指標指向一個會接收選取範圍的開始字元位置的 [POINT\_PTR 結構](../structure/point_ptr)。如果沒有選取任何內容，則會返回游標位置。如果有多重選取，則會返回第一個選取範圍的開頭和最後一個選取範圍的結尾。若要檢索每個選取範圍，請使用 [Editor\_GetMultiSel](../macro/editor_getmultisel)。

在儲存格選取模式中，請使用 POS\_CELL\_LOGICAL 或 POS\_CELL\_VIEW 來檢索第一個和最後一個選取的儲存格。使用其他值時，會返回游標位置。

## 返回值

不使用返回值。
