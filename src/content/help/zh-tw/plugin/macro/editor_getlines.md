# Editor\_GetLines

檢索目前的文件的行數。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_LINES](../message/ee_get_lines) 訊息。

```cpp
UINT_PTR Editor_GetLines( HWND hwnd, int nLogical );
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

## 返回值

返回在 EmEditor 中的行數。如果最後的一行以歸位字元結尾，那麼最後的一行也會被算在內。如果文字為空，返回 1。

## 範例

以下範例會顯示文件的行數。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu lines", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
