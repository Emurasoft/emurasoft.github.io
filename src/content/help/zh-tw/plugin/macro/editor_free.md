# Editor\_Free

釋放一個指定的外掛程式。您能直接用該內嵌函式或明確地傳送 [EE\_FREE](../message/ee_free) 訊息。

```cpp
BOOL Editor_Free( HWND hwnd, ATOM atom );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`atom`

指定一個指定外掛程式檔案名的 atom。

## 返回值

如果外掛程式被釋放，返回值是 TRUE。如果外掛程式沒有被釋放，返回值是 FALSE。
