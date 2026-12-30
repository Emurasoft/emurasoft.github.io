# Editor\_SerialToLogical

把序列位置轉換為邏輯座標。序列位置是從整個文字的開頭算起的字元索引，從零開始。換行字元也會計算在內：CR+LF 計為兩個字元，僅 CR 或僅 LF 計為一個字元。您能直接用該內嵌函式或明確地傳送 [EE\_SERIAL\_TO\_LOGICAL](../message/ee_serial_to_logical) 訊息。

```cpp
void Editor_SerialToLogical( HWND hwnd, UINT_PTR nSerial, POINT_PTR* pptLogical );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nSerial`

指定一個要被轉換的序列位置。如果該位置超出文字結尾，則傳回文字結尾的座標。

`pptLogical`

指標指向一個將接收轉換後的邏輯座標的 [POINT\_PTR 結構](../structure/point_ptr)。

## 返回值

不使用返回值。

## 範例

以下範例會選取文件中第 100 個字元之後的 10 個字元。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_SerialToLogical( hwndView, 100, &pt );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_SerialToLogical( hwndView, 110, &pt );
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
