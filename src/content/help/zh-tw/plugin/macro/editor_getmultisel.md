# Editor\_GetMultiSel

當多個選區都可用時，檢索一個指定選區的資訊。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) 訊息。

```cpp
UINT_PTR Editor_GetMultiSel( HWND hwnd, UINT_PTR iSel, SEL_INFO* pSelInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iSel`

要檢索資訊的選區的索引。如果數值是 -1，那麼選區的數目會被返回。

`pSelInfo`

指標至
[SEL\_INFO](../structure/sel_info) 結構。

## 返回值

如果 `iSel` 是 -1，返回值是選區的數目。否則，返回值是 TRUE 如果指定選區的資訊被檢索。返回值是 FALSE 如果選區不是多個選區或者函式發生錯誤。

## 範例

以下範例會顯示多重選取的數目，以及第一個選取範圍開始的行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
	if( nCount == 0 )  return;   // 沒有多重選取
	SEL_INFO si = { 0 };
	si.cbSize = sizeof( si );
	Editor_GetMultiSel( hwndView, 0, &si );
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu selections. The first one begins on line %Id.", nCount, si.ptStart.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 Version 13.00 或之後的版本。
