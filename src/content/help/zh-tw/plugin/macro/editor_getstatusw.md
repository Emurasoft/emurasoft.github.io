# Editor\_GetStatusW

以 Unicode 字串檢索最後顯示在狀態列上的訊息。EmEditor 在開啟檔案後顯示的檔案大小和行數不會被檢索。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_STATUSW 訊息](../message/ee_get_statusw)。

```cpp
UINT_PTR Editor_GetStatusW( HWND hwnd, LPCWSTR szStatus, UINT_PTR nBufSize );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nBufSize`

用字元數指定緩衝區的大小，包括終止空字元。如果 `szStatus` 為 NULL，您可以指定 0。如果緩衝區大小不夠， `szStatus` 不會檢索任何字串。

`szStatus`

指定要檢索字串的緩衝區。如果指定 NULL，返回足夠的緩衝區大小來檢索字串。

## 返回值

返回檢索字串所需的緩衝區大小 (字元數，包括終止空字元)。如果狀態列已隱藏，返回值為 0。

## 範例

以下範例會顯示狀態列的文字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[260] = { 0 };
	Editor_GetStatusW( hwndView, sz, _countof( sz ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
