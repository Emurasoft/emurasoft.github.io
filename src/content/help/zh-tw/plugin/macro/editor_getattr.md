# Editor\_GetAttr

在指定位置檢索組態與屬性。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_ATTR](../message/ee_get_attr)
訊息。

```cpp
BOOL Editor_GetAttr( HWND hwnd, ATTR_INFO* pAI );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pAI`

指標至 [ATTR\_INFO](../structure/attr_info) 結構。

## 返回值

返回值是 TRUE 如果成功，或 FALSE 如果不成功。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
