# EE\_GET\_SCROLL\_POS

檢索捲軸的目前位置。您能明確地傳送該訊息或用
[Editor\_GetScrollPos](../macro/editor_getscrollpos)
內嵌函式。

```cpp
EE_GET_SCROLL_POS
wParam = 0;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## 參數

`pptPos`

指標指向一個會接收捲軸位置的 [POINT\_PTR 結構](../structure/point_ptr)。`y` 是向下捲動的顯示行數，`x` 是向右捲動的欄數。兩者都從 0 開始。如果有標題行固定在頂端，請將標題行的行數加到 `y`，以取得會捲動的第一個顯示行。

## 返回值

不使用返回值。
