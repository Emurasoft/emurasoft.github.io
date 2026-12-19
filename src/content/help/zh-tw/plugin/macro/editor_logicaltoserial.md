# Editor\_LogicalToSerial

把邏輯坐標轉換為序列位置。序列位置是以零為初始值的整個文字起始處的字元的索引。
您能直接用該內嵌函式或明確地傳送
[EE\_LOGICAL\_TO\_SERIAL](../message/ee_logical_to_serial)
訊息。

```cpp
UINT_PTR Editor_LogicalToSerial( HWND hwnd, POINT_PTR* pptLogical );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pptLogical`

指標至一個指定要被轉換的邏輯坐標的 [POINT\_PTR 結構](../structure/point_ptr)。

## 返回值

返回序列位置。
