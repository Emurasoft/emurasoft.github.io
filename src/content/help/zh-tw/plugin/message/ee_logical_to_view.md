# EE\_LOGICAL\_TO\_VIEW

把邏輯坐標轉換為顯示坐標。您能明確地發送該消息或用
[Editor\_LogicalToView](../macro/editor_logicaltoview)
內嵌函式。

```cpp
EE_LOGICAL_TO_VIEW
wParam = (WPARAM) (POINT_PTR*) pptLogical;
lParam = (LPARAM) (POINT_PTR*) pptView;
```

## 參數

`pptLogical`

指針指向一個指定要被轉換的邏輯坐標的 [POINT\_PTR 結構](../structure/point_ptr)。

`pptView`

指針指向一個 [POINT\_PTR 結構](../structure/point_ptr) 來接收一個轉換后的顯示坐標。

## 返回值

不使用返回值。
