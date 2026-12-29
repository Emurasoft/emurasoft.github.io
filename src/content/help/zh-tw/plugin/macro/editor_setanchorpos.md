# Editor\_SetAnchorPos

設定選區的原點。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_ANCHOR\_POS](../message/ee_set_anchor_pos) 訊息。

```cpp
HRESULT Editor_SetAnchorPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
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

`pptPos`

指標至一個指定選區原點的 [POINT\_PTR 結構](../structure/point_ptr)。

## 返回值

如果成功，返回 `S_OK`。如果 `pptPos` 為 NULL 或指定的儲存格位置無效，返回 `E_INVALIDARG`。

## 範例

以下範例會將選取範圍擴展到文件的開頭。游標不會移動。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt = { 0, 0 };
	Editor_SetAnchorPos( hwndView, POS_LOGICAL_W, &pt );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 4.03 或之後的版本。
