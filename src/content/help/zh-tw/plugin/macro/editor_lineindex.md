# Editor\_LineIndex

檢索在 EmEditor 中一個指定行的第一個字元的字元索引。字元索引是從文字的開頭算起的索引，從零開始。您能直接用該內嵌函式或明確地傳送 [EE\_LINE\_INDEX](../message/ee_line_index)
訊息。

```cpp
UINT_PTR Editor_LineIndex( HWND hwnd, BOOL bLogical, UINT_PTR yLine );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`bLogical`

如果行號是按邏輯座標標示，指定 TRUE。如果行號是按顯示座標標示，指定 FALSE。

`yLine`

指定從零開始的行號。-1 代表目前的行 (游標所在行) 的行號。如果指定 -1，則不論 `bLogical` 為何，都會使用游標所在的邏輯行。

## 返回值

返回值是在 `yLine` 參數中指定的行的字元索引。在 26.5.3 和更早的版本中，在快速檢視模式中，即使使用顯示座標，也會計入被篩選隱藏的行。

## 範例

以下範例會以從文件開頭算起的字元數顯示游標的位置。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const UINT_PTR nLineStart = Editor_LineIndex( hwndView, TRUE, pt.y );

	WCHAR sz[80];
	swprintf_s( sz, L"The line begins at %Iu, and the cursor is at %Iu.", nLineStart, nLineStart + pt.x );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
