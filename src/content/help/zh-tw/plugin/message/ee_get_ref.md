# EE\_GET\_REF

檢索一個指定外掛程式的引用號。您能明確地傳送該訊息或用
[Editor\_GetRef](../macro/editor_getref) 內嵌函式。

```cpp
EE_GET_REF
wParam = 0;
lParam = (LPARAM)(ATOM)atom;
```

## 參數

`atom`

指定一個指定外掛程式檔案名的 atom。

## 返回值

返回值是一個指定外掛程式的引用號。如果返回值小於或等於零，指定的外掛程式能從 EmEditor 上安全解除安裝。
