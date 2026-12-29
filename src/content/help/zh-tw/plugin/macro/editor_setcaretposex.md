# Editor\_SetCaretPosEx

移動游標位置並且選擇性地延伸選區。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_CARET\_POS](../message/ee_set_caret_pos) 訊息。

```cpp
HRESULT Editor_SetCaretPosEx( HWND hwnd, int nLogical, POINT_PTR* pptPos, BOOL bExtend );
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

指標至一個指定游標位置的 [POINT\_PTR 結構](../structure/point_ptr)。

`bExtend`

決定是否要延伸目前的選區。如果 `bExtend` 是 TRUE，那麼選區活動尾端會移動到指定位置，而定位端仍會留在原來的位置。否則，兩端都會被移動到指定的位置。

## 返回值

如果成功，返回 `S_OK`。如果指定的儲存格位置無效，返回 `E_INVALIDARG`。如果指定的行不存在，游標不會移動，但會返回 `S_OK`。

## 範例

以下範例會選取目前的行的前 3 個字元。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	pt.x = 0;
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
	pt.x = 3;
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );   // TRUE 會擴展選取範圍
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 4.03 或之後的版本。然而，POS\_SCROLL\_DONT\_CARE，POS\_SCROLL\_CENTER，以及 POS\_SCROLL\_TOP 旗標支援 EmEditor 6.00 或之後的版本。POS\_SCROLL\_ALWAYS 支援 EmEditor 7.00.4 或之後的版本。
