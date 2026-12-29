# Editor\_DocGetLines

檢索指定文件的行數。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_LINES](../message/ee_get_lines) 訊息。

```cpp
UINT_PTR Editor_DocGetLines( HWND hwnd, int iDoc, int nLogical );
UINT_PTR Editor_DocGetLines( HWND hwnd, HEEDOC hDoc, int nLogical );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iDoc`

指定目標文件的索引標籤的索引，從零開始。如果該索引標籤在分割視窗中有兩個文件，則以使用中的文件為目標文件。如果指定值為 -1，目前的使用中的文件會被設為目標文件。

`hDoc`

指定目標文件的控制代碼。如果指定 NULL，則目前使用中的文件將成為目標。

`nLogical`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| POS\_VIEW | 顯示座標 |
| POS\_LOGICAL\_A | 邏輯座標 (把雙位元組字元計為兩個) |
| POS\_LOGICAL\_W | 邏輯座標 (把雙位元組字元計為一個) |

## 返回值

返回文件中的行數。如果最後的一行以換行字元結尾，那麼最後的一行也會被算在內。如果文字為空，返回 1。

## 範例

以下範例會顯示所有開啟的文件的總行數。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT_PTR nTotal = 0;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		nTotal += Editor_DocGetLines( hwndView, hDoc, POS_LOGICAL_W );
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d documents have %Iu lines.", nDocs, nTotal );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
