# Editor\_GetRef

檢索一個指定外掛程式的引用號。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_REF](../message/ee_get_ref) 訊息。

```cpp
int Editor_GetRef( HWND hwnd, ATOM atom );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`atom`

指定一個指定外掛程式檔案名的 atom。

## 返回值

返回值是一個指定外掛程式的引用號。如果返回值小於或等於零，指定的外掛程式能從 EmEditor 上安全解除安裝。
