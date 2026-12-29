# Editor\_GetMultiSel

當多個選取範圍都可用時，檢索一個指定選取範圍的資訊。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) 訊息。

```cpp
UINT_PTR Editor_GetMultiSel( HWND hwnd, UINT_PTR iSel, SEL_INFO* pSelInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iSel`

要檢索資訊的選取範圍的索引，從零開始。選取範圍從文件的頂端開始依序排列。如果數值是 -1，那麼選取範圍的數目會被返回。如果沒有多重選取，即使選取了文字，數目也是 0。在這種情況下，請使用 [Editor\_GetSelStart](editor_getselstart) 和 [Editor\_GetSelEnd](editor_getselend)。

`pSelInfo`

指標指向
[SEL\_INFO](../structure/sel_info) 結構。

## 返回值

如果 `iSel` 是 -1，返回值是選取範圍的數目。否則，如果檢索到指定選取範圍的資訊，返回值是 TRUE。如果選取範圍不是多重選取模式，或函式發生錯誤，返回值是 FALSE。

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
