# EE\_GET\_REF

檢索一個指定外掛程式的參考計數。您能明確地傳送該訊息或用
[Editor\_GetRef](../macro/editor_getref) 內嵌函式。

```cpp
EE_GET_REF
wParam = 0;
lParam = (LPARAM)(ATOM)atom;
```

## 參數

`atom`

指定一個全域 atom (`GlobalAddAtom`)，表示外掛程式的檔案名稱，例如 `WordCount.dll`。如果外掛程式不是直接位於 PlugIns 資料夾中，請使用相對於此資料夾的路徑。

## 返回值

返回值是一個指定外掛程式的參考計數。如果返回值小於或等於零，指定的外掛程式能從 EmEditor 上安全解除安裝。
