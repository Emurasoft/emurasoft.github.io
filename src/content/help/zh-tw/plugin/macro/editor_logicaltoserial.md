# Editor\_LogicalToSerial

把邏輯座標轉換為序列位置。序列位置是從整個文字的開頭算起的字元索引，從零開始。換行字元也會計算在內：CR+LF 計為兩個字元，僅 CR 或僅 LF 計為一個字元。您能直接用該內嵌函式或明確地傳送 [EE\_LOGICAL\_TO\_SERIAL](../message/ee_logical_to_serial) 訊息。

```cpp
UINT_PTR Editor_LogicalToSerial( HWND hwnd, POINT_PTR* pptLogical );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pptLogical`

指標指向一個指定要被轉換的邏輯座標的 [POINT\_PTR 結構](../structure/point_ptr)。該位置必須存在於文件中。如果位置超出行尾或文件結尾，會返回錯誤的值。

## 返回值

返回序列位置。

## 範例

以下範例會以從文件開頭算起的字元數顯示游標的位置。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu characters are before the cursor.", Editor_LogicalToSerial( hwndView, &pt ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
