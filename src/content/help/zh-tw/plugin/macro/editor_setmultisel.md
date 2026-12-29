# Editor\_SetMultiSel

當多個選取內容可用時，設定指定的選取內容的資訊。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) 訊息。

```cpp
UINT_PTR Editor_SetMultiSel( HWND hwnd, UINT_PTR iSel, const SEL_INFO* pSelInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iSel`

將設定其資訊的選取內容的索引。

`pSelInfo`

指標指向
[SEL\_INFO](../structure/sel_info) 結構。

## 返回值

如果設定了指定的選取內容資訊，則為 TRUE。如果選取內容不是多選模式或函式中發生錯誤，則返回值為 FALSE。在快速檢視模式中，返回值也是 FALSE。

## 範例

以下範例會將多重選取的每個選取範圍縮短一個字元。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
	for( UINT_PTR i = 0; i < nCount; i++ ){
		SEL_INFO si = { 0 };
		si.cbSize = sizeof( si );
		if( Editor_GetMultiSel( hwndView, i, &si ) && si.ptEnd.x > si.ptStart.x ){
			si.ptEnd.x--;
			si.ptCaret = si.ptEnd;
			Editor_SetMultiSel( hwndView, i, &si );
		}
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 Version 20.2 或之後的版本。
