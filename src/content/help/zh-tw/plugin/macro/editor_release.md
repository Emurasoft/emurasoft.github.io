# Editor\_Release

遞減外掛程式的參考計數。您能直接用該內嵌函式或明確地傳送 [EE\_RELEASE](../message/ee_release) 訊息。

```cpp
int Editor_Release( HWND hwnd, HINSTANCE hInstance );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`hInstance`

指定外掛程式的執行個體控制代碼。

## 返回值

返回值是遞減之後的外掛程式的參考計數。如果返回值小於或等於零，指定的外掛程式可以安全地從 EmEditor 卸載。
