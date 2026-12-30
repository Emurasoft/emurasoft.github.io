# Editor\_LineFromChar

檢索包含指定字元索引 (序列位置) 的行的索引。字元索引是從整個文字的開頭算起的索引，從零開始。換行字元也會計算在內：CR+LF 計為兩個字元，僅 CR 或僅 LF 計為一個字元。您能直接用該內嵌函式或明確地傳送 [EE\_LINE\_FROM\_CHAR](../message/ee_line_from_char) 訊息。

```cpp
UINT_PTR Editor_LineFromChar( HWND hwnd, int nLogical, UINT_PTR nSerialIndex );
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

`nSerialIndex`

指定要檢索其行號的行所包含的字元的字元索引。如果參數是 -1，EE\_LINE\_FROM\_CHAR
檢索目前的行 (游標所在行) 的行號。

## 返回值

返回值是從零開始的、包含由 `nSerialIndex` 指定的字元索引的行號。在 26.5.3 和更早的版本中，在快速檢視模式中，即使使用顯示座標，也會計入被篩選隱藏的行。

## 範例

以下範例會顯示文件中第 1,000 個字元所在行的編號。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 兩個編號都從 0 開始。
	const UINT_PTR y = Editor_LineFromChar( hwndView, POS_LOGICAL_W, 999 );
	WCHAR sz[80];
	swprintf_s( sz, L"The 1,000th character is on line %Iu.", y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
