# Editor\_GetCaretPos

檢索目前的游標位置。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_CARET\_POS](../message/ee_get_caret_pos) 訊息。

```cpp
void Editor_GetCaretPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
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

指標指向一個會接收目前的游標位置的 [POINT\_PTR 結構](../structure/point_ptr)。

## 返回值

不使用返回值。

## 範例

以下範例會顯示游標的位置。外掛程式的位置從 0 開始，因此範例會加上 1。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"Line %Id, Column %Id", pt.y + 1, pt.x + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
