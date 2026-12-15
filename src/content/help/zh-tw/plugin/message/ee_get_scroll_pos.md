# EE\_GET\_SCROLL\_POS

檢索捲軸的目前游標位置。您能明確地發送該消息或用
[Editor\_GetScrollPos](../macro/editor_getscrollpos)
內嵌函式。

```cpp
EE_GET_SCROLL_POS
wParam = 0;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## 參數

`pptPos`

指標指向一個會接收捲軸位置的 [POINT\_PTR 結構](../structure/point_ptr)。

## 返回值

不使用返回值。
