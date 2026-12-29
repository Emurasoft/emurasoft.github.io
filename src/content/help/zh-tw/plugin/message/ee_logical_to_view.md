# EE\_LOGICAL\_TO\_VIEW

把邏輯座標轉換為顯示座標。您能明確地傳送該訊息或用
[Editor\_LogicalToView](../macro/editor_logicaltoview)
內嵌函式。

```cpp
EE_LOGICAL_TO_VIEW
wParam = (WPARAM) (POINT_PTR*) pptLogical;
lParam = (LPARAM) (POINT_PTR*) pptView;
```

## 參數

`pptLogical`

指標指向一個指定要被轉換的邏輯座標的 [POINT\_PTR 結構](../structure/point_ptr)。

`pptView`

指標指向一個 [POINT\_PTR 結構](../structure/point_ptr) 來接收一個轉換後的顯示座標。

## 返回值

不使用返回值。
