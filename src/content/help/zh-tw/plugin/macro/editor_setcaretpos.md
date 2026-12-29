# Editor\_SetCaretPos

指定游標位置。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_CARET\_POS](../message/ee_set_caret_pos) 訊息。

```cpp
void Editor_SetCaretPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nLogical`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| POS\_VIEW | 顯示坐標 |
| POS\_LOGICAL\_A | 邏輯坐標 (把雙位元組字元計為兩個) |
| POS\_LOGICAL\_W | 邏輯坐標 (把雙位元組字元計為一個) |
| POS\_CELL\_LOGICAL | CSV 儲存格單位 (邏輯坐標) |
| POS\_CELL\_VIEW | CSV 儲存格單位 (顯示坐標) |
| POS\_SCROLL\_ALWAYS | 與 POS\_SCROLL\_CENTER 或 POS\_SCROLL\_TOP 一起使用。即使新的游標位置已經可見，也會捲動。在 26.5.3 和更早的版本中，除了快速檢視模式之外，將 POS\_SCROLL\_CENTER 與此旗標一起使用時，游標位置會被移到視窗的頂部。 |
| POS\_SCROLL\_CENTER | 游標位置向視窗中心靠近。 |
| POS\_SCROLL\_DONT\_CARE | 游標位置成為捲動變得最小的地方。 |
| POS\_SCROLL\_TOP | 游標位置成為視窗的頂部。 |

`pptPos`

指標至一個指定游標位置的 [POINT\_PTR 結構](../structure/point_ptr) 。

## 返回值

不使用返回值。

## 範例

以下範例會將游標移動到最後一行的行首。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	pt.x = 0;
	pt.y = Editor_GetLines( hwndView, POS_LOGICAL_W ) - 1;
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 4.03 或之後的版本。然而，POS\_SCROLL\_DONT\_CARE，POS\_SCROLL\_CENTER，以及 POS\_SCROLL\_TOP 旗標支援 EmEditor 6.00 或之後的版本。POS\_SCROLL\_ALWAYS 支援 EmEditor 7.00.4 或之後的版本。
