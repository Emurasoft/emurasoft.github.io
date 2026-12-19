# EE\_SET\_ANCHOR\_POS

設定選區的原點。您能明確地傳送該訊息或用 [Editor\_SetAnchorPos](../macro/editor_setanchorpos)
內嵌函式。

```cpp
EE_SET_ANCHOR_POS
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

`pptPos`

指標指向一個指定選區原點的 [POINT\_PTR 結構](../structure/point_ptr)。

## 返回值

如果成功，返回 `S_OK`。如果 `pptPos` 為 NULL 或指定的儲存格位置無效，返回 `E_INVALIDARG`。

## 支援版本

支援 EmEditor 4.03 或之後的版本。
