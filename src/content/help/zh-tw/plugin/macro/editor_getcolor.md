# Editor\_GetColor

檢索指定部分的文字、背景顏色以及樣式。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_COLOR](../message/ee_get_color) 訊息。

```cpp
BOOL Editor_GetColor( HWND hwnd, BOOL bFind, UINT nIndex, COLORREF* pclrText, COLORREF* pclrBack, int* pnAttr );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`bFind`

如果檢索的顏色是尋找顏色，指定 TRUE；如果檢索的是其他部分的顏色，指定 FALSE。

`nIndex`

指定要檢索顏色的索引。如果 bFind 是 FALSE，索引必須小於 MAX\_SMART\_COLOR。如果 bFind 是 TRUE，索引 0 表示尋找的顏色，1 或更大的索引表示醒目提示的搜尋字串的顏色。

`pclrText`

指定一個指標來檢索文字顏色。它可以是一個 RGB 值或下列的值之一。

| 值 | 含義 |
| --- | --- |
| DEFAULT\_COLOR | 使用 Windows 系統顏色。 |
| TRANSPARENT\_COLOR | 顏色透明。 |

`pclrBack`

指定一個指標來檢索背景顏色。它可以是一個 RGB 值或下列的值之一。

| 值 | 含義 |
| --- | --- |
| DEFAULT\_COLOR | 使用 Windows 系統顏色。 |
| TRANSPARENT\_COLOR | 顏色透明。 |

`pnAttr`

指定一個要檢索樣式的指標。它可以是下列的值之一。

| 值 | 含義 |
| --- | --- |
| SMART\_COLOR\_FONT\_NORMAL | 字型為標準。 |
| SMART\_COLOR\_FONT\_UNDERLINE | 字型帶底線。 |
| SMART\_COLOR\_FONT\_BOLD | 字型是粗體。 |
| SMART\_COLOR\_FONT\_ITALIC | 字型是斜體。 |
| SMART\_COLOR\_FONT\_WIGGLY | 字型彎曲。 |
| SMART\_COLOR\_FONT\_DOTTED | 如果是線條，指定的線條為虛線。 |
| SMART\_COLOR\_FONT\_THICK\_LINE | 如果是線條，指定的線條為粗線。 |

## 返回值

如果成功，返回值是 TRUE；如果失敗，返回值是 FALSE。

## 範例

以下範例會顯示組態中一般文字的顏色。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLORREF clrText, clrBack;
	int nAttr;
	if( !Editor_GetColor( hwndView, FALSE, SMART_COLOR_NORMAL, &clrText, &clrBack, &nAttr ) )  return;
	if( clrText == DEFAULT_COLOR )  clrText = GetSysColor( COLOR_WINDOWTEXT );
	if( clrBack == DEFAULT_COLOR )  clrBack = GetSysColor( COLOR_WINDOW );
	WCHAR sz[80];
	swprintf_s( sz, L"Text: #%02X%02X%02X, Background: #%02X%02X%02X", GetRValue( clrText ), GetGValue( clrText ), GetBValue( clrText ), GetRValue( clrBack ), GetGValue( clrBack ), GetBValue( clrBack ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 14.4 或之後的版本。
