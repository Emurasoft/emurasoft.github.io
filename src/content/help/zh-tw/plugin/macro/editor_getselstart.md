# Editor\_GetSelStart

檢索選取範圍的開始字元位置。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_SEL\_START](../message/ee_get_sel_start) 訊息。

```cpp
void Editor_GetSelStart( HWND hwnd, int nLogical, POINT_PTR* pptPos );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nLogical`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| POS\_VIEW | 顯示座標 |
| POS\_LOGICAL\_A | 邏輯座標 (把雙位元組字元計為兩個) |
| POS\_LOGICAL\_W | 邏輯座標 (把雙位元組字元計為一個) |
| POS\_CELL\_LOGICAL | CSV 儲存格單位 (邏輯座標) |
| POS\_CELL\_VIEW | CSV 儲存格單位 (顯示座標) |

所有位置都從 0 開始。使用 POS\_CELL\_LOGICAL 和 POS\_CELL\_VIEW 時，`x` 是 CSV 的欄，`y` 是行。

`pptPos`

指標指向一個會接收選取範圍的開始字元位置的 [POINT\_PTR 結構](../structure/point_ptr)。如果沒有選取任何內容，則會返回游標位置。如果有多重選取，則會返回第一個選取範圍的開頭和最後一個選取範圍的結尾。若要檢索每個選取範圍，請使用 [Editor\_GetMultiSel](editor_getmultisel)。

在儲存格選取模式中，請使用 POS\_CELL\_LOGICAL 或 POS\_CELL\_VIEW 來檢索第一個和最後一個選取的儲存格。使用其他值時，會返回游標位置。

## 返回值

不使用返回值。

## 範例

以下範例會顯示選取範圍的第一行和最後一行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptStart, ptEnd;
	Editor_GetSelStart( hwndView, POS_LOGICAL_W, &ptStart );
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &ptEnd );
	if( ptEnd.x == 0 && ptEnd.y > ptStart.y )  ptEnd.y--;   // 選取範圍以上一行的換行字元結束
	WCHAR sz[80];
	swprintf_s( sz, L"The selection is from line %Id to line %Id.", ptStart.y + 1, ptEnd.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
