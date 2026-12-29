# EE\_SET\_SCROLL\_POS

指定捲軸位置。您能明確地傳送該訊息或用 [Editor\_SetScrollPos](../macro/editor_setscrollpos) 內嵌函式或 [Editor\_SetScrollPosEx](../macro/editor_setscrollposex) 內嵌函式。

```cpp
EE_SET_SCROLL_POS
wParam = (WPARAM) (BOOL) bCanMoveCursor;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## 參數

`bCanMoveCursor`

如果該參數是 TRUE 並且 [**透過捲動來移動游標** 核取方塊](../../dlg/properties/scroll/index) 被勾選，游標位置也會被移動。選取文字時或在快速檢視模式中，游標位置不會被移動。如果該參數是 FALSE，游標位置則不會被移動。

`pptPos`

指標指向一個指定捲軸位置的 [POINT\_PTR 結構](../structure/point_ptr)。`y` 是向下捲動的顯示行數，`x` 是向右捲動的欄數。兩者都從 0 開始。如果有標題行固定在頂端，請將標題行的行數加到 `y`，以取得會捲動的第一個顯示行。如果其中一個值為負數，則不執行任何動作。超出結尾的位置會被限制在有效範圍內。

## 返回值

不使用返回值。

## 支援版本

支援 EmEditor 3.00 或之後的版本。然而，bCanMoveCursor 支援 EmEditor 5.00 或之後的版本。在前幾個版本中，bCanMoveCursor 被假定為 FALSE。
