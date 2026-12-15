# Editor\_GetColumn

在 CSV 模式中取得一欄文字。您能用該內嵌函式或明確地發送 [EE\_GET\_COLUMN](../message/ee_get_column) 消息。

```cpp
HRESULT Editor_GetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pColumnStruct`

指標指向 [COLUMN\_STRUCT](../structure/column_struct) 結構。

## 返回值

返回值是緩衝區的大小，包括如果成功檢索文字所需的終止 NULL 的字元數，或者如果失敗的負值。返回值可以大於檢索文字的確切大小。
