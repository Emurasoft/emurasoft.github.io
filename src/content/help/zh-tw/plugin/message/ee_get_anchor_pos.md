# EE\_GET\_ANCHOR\_POS

檢索選取範圍的原點。您能明確地傳送該訊息或用 [Editor\_GetAnchorPos](../macro/editor_getanchorpos) 內嵌函式。

```cpp
EE_GET_ANCHOR_POS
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

指標指向一個會接收選取範圍原點的 [POINT\_PTR 結構](../structure/point_ptr)。如果沒有選取任何內容，則會返回游標位置。

## 返回值

不使用返回值。

## 支援版本

支援 EmEditor 4.03 或之後的版本。
