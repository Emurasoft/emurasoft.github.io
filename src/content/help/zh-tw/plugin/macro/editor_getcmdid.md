# Editor\_GetCmdID

獲得外掛程式命令 ID。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_CMD\_ID](../message/ee_get_cmd_id)
訊息。

```cpp
UINT Editor_GetCmdID( HWND hwnd, HINSTANCE hInstance );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`hInstance`

指定外掛程式的執行個體控制代碼。

## 返回值

返回命令 ID 來執行該外掛程式。
