# EE\_ADD\_REF

遞增外掛程式的參考計數。您可以明確地傳送該訊息或用 [Editor\_AddRef](../macro/editor_addref) 內嵌函式。

```cpp
EE_ADD_REF
wParam = 0;
lParam = (LPARAM)(HINSTANCE)hInstance;
```

## 參數

`hInstance`

指定外掛程式的執行個體控制代碼。

## 返回值

返回值是外掛程式在遞增後的參考計數。如果返回值小於或等於零的話，指定的外掛程式能安全地從 EmEditor 上被解除安裝。
