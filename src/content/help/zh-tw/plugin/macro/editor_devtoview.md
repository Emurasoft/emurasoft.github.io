# Editor\_DevToView

轉換指定位置的裝置 (用戶端) 坐標來顯示坐標。您能直接用該內嵌函式或明確地發送
[EE\_DEV\_TO\_VIEW](../message/ee_dev_to_view) 消息。

```cpp
void Editor_DevToView( HWND hwnd, POINT_PTR* pptDev, POINT_PTR* pptView );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pptDev`

指標至一個指定要被轉換的裝置坐標的 [POINT\_PTR 結構](../structure/point_ptr)。

`pptView`

指標至一個 [POINT\_PTR 結構](../structure/point_ptr) 來接收轉換後的顯示坐標。

## 返回值

不使用返回值。
