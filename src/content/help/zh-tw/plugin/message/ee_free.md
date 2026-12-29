# EE\_FREE

釋放一個指定的外掛程式。您能明確地傳送該訊息或用 [Editor\_Free](../macro/editor_free) 內嵌函式。

EmEditor 不會檢查外掛程式的參考計數。如果其他外掛程式可能正在使用它，請先使用 [EE\_GET\_REF](ee_get_ref) 檢查參考計數。外掛程式不能釋放自己。

```cpp
EE_FREE
wParam = 0;
lParam = (LPARAM)(ATOM)atom;
```

## 參數

`atom`

指定一個全域 atom (`GlobalAddAtom`)，表示外掛程式的檔案名稱，例如 `WordCount.dll`。如果外掛程式不是直接位於 PlugIns 資料夾中，請使用相對於此資料夾的路徑。

## 返回值

如果外掛程式被釋放，返回值是 TRUE。如果外掛程式沒有被釋放，返回值是 FALSE。
