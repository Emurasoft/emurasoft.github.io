# Editor\_ViewToLogical

把一個指定位置的顯示坐標轉換為邏輯坐標。您能直接用該內嵌函式或明確地傳送
[EE\_VIEW\_TO\_LOGICAL](../message/ee_view_to_logical)
訊息。

```cpp
void Editor_ViewToLogical( HWND hwnd, const POINT_PTR* pptView, POINT_PTR* pptLogical );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pptView`

指標至一個用來指定要轉換的顯示坐標的 [POINT\_PTR 結構](../structure/point_ptr)。

`pptLogical`

指標至一個要接收轉換後的邏輯坐標的 [POINT\_PTR 結構](../structure/point_ptr)。

## 返回值

不使用返回值。
