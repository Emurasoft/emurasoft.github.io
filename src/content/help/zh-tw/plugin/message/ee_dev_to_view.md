# EE\_DEV\_TO\_VIEW

把指定位置的裝置 (用戶端) 座標轉換為顯示座標。您能明確地傳送該訊息或用
[Editor\_DevToView](../macro/editor_devtoview) 內嵌函式。

```cpp
EE_DEV_TO_VIEW
wParam = (WPARAM) (POINT_PTR*) pptDev;
lParam = (LPARAM) (POINT_PTR*) pptView;
```

## 參數

`pptDev`

指標指向一個指定要被轉換的裝置座標的 [POINT\_PTR 結構](../structure/point_ptr)。

`pptView`

指標指向一個 [POINT\_PTR 結構](../structure/point_ptr) 來接收轉換後的顯示座標。

## 返回值

不使用返回值。
