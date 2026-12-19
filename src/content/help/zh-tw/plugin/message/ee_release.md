# EE\_RELEASE

遞減外掛程式的引用號。您能明確地傳送該訊息或用 [Editor\_Release](../macro/editor_release) 內嵌函式。

```cpp
EE_RELEASE
wParam = 0;
lParam = (LPARAM)(HINSTANCE)hInstance;
```

## 參數

`hInstance`

指定外掛程式的執行個體控制代碼。

## 返回值

返回值是遞減之後的外掛程式的引用號。如果返回值小於或等於零，指定的外掛程式能安全地從 EmEditor 上解除安裝。
