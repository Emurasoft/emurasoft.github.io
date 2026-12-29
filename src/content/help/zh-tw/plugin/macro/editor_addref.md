# Editor\_AddRef

遞增外掛程式的參考計數。您能直接用該內嵌函式或明確地傳送 [EE\_ADD\_REF](../message/ee_add_ref) 訊息。

```cpp
int Editor_AddRef( HWND hwnd, HINSTANCE hInstance );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`hInstance`

為外掛程式指定執行個體控制代碼。

## 返回值

返回值是外掛程式在遞增後的參考計數。如果返回值小於或等於零的話，指定的外掛程式可以安全地從 EmEditor 卸載。
