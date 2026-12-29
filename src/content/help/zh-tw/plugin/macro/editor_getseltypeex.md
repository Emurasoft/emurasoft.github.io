# Editor\_GetSelTypeEx

獲得選取範圍狀態的類型。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_SEL\_TYPE](../message/ee_get_sel_type) 訊息。

```cpp
int Editor_GetSelTypeEx( HWND hwnd, BOOL bNeedAlways );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`bNeedAlways`

如果參數是 TRUE，EE\_GET\_SEL\_TYPE 即使沒有選取，也會返回選取範圍狀態的類型。如果參數是 FALSE，EE\_GET\_SEL\_TYPE 在沒有選取時會返回 SEL\_TYPE\_NONE。如果此參數是 TRUE，則不會返回 SEL\_TYPE\_NONE，而在沒有選取時，類型通常是 SEL\_TYPE\_CHAR。若要知道是否選取了文字，請檢查 SEL\_TYPE\_SELECTED。

## 返回值

返回一個下列值的組合。SEL\_TYPE\_NONE，SEL\_TYPE\_CHAR，SEL\_TYPE\_LINE，和 SEL\_TYPE\_BOX 不能被組合。SEL\_TYPE\_KEYBOARD、SEL\_TYPE\_KEEP、SEL\_TYPE\_MULTI 和 SEL\_TYPE\_SELECTED 能與其他值組合。用 `(nSelType & SEL_TYPE_MASK)` 可以取得不含這些值的類型。如果 bNeedAlways 是 TRUE，並且文字被選取的話，會返回與 SEL\_TYPE\_SELECTED 進行邏輯或 (OR) 運算的值。如果 bNeedAlways 是 FALSE，不會使用 SEL\_TYPE\_SELECTED。

在儲存格選取模式中，如果沒有正在編輯的儲存格，則不會回報選取的儲存格：類型與沒有選取時相同。若要檢索選取的儲存格，請使用 [Editor\_GetSelStart](editor_getselstart) 和 [Editor\_GetSelEnd](editor_getselend)，並指定 POS\_CELL\_LOGICAL。

| 值 | 含義 |
| --- | --- |
| SEL\_TYPE\_NONE | 沒有選取。 |
| SEL\_TYPE\_CHAR | 字元被選取。 |
| SEL\_TYPE\_LINE | 行被選取。 |
| SEL\_TYPE\_BOX | 垂直選取範圍被選取。 |
| SEL\_TYPE\_KEYBOARD | 用鍵盤選取。 |
| SEL\_TYPE\_KEEP | 移動游標時保持選取。 |
| SEL\_TYPE\_MULTI | 可以使用多重選取。 |
| SEL\_TYPE\_SELECTED | 已選取 (當 bNeedAlways = TRUE)。 |

## 範例

以下範例會顯示選取範圍的類型、是否使用鍵盤選取，以及是否為多重選取。指定 TRUE 時，即使選取範圍是空的，也會取得類型。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nType = Editor_GetSelTypeEx( hwndView, TRUE );
	WCHAR sz[80];
	swprintf_s( sz, L"Type: %d, with the keyboard: %s, multiple: %s", nType & SEL_TYPE_MASK, ( nType & SEL_TYPE_KEYBOARD ) ? L"Yes" : L"No", ( nType & SEL_TYPE_MULTI ) ? L"Yes" : L"No" );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 3.00 或之後的版本。然而，bNeedAlways 支援 EmEditor 5.00 或之後的版本。在 5.00 之前的版本中，bNeedAlways 被假定為 FALSE。
