# Editor\_GetActiveString

檢索使用中的字串。您能用這個內嵌函式或明確地發送 [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) 消息。

```cpp
int Editor_GetActiveString( HWND hwnd, ACTIVE_STRING_INFO* pInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pInfo`

指標指向 [ACTIVE\_STRING\_INFO](../structure/active_string_info) 結構。

## 返回值

返回要檢索包含終止 NULL 字元的使用中的字串所需的緩衝區字元數。

## 支援版本

支援 EmEditor Professional 16.9 或之後的版本。
