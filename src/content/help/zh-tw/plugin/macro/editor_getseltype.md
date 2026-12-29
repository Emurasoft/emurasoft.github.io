# Editor\_GetSelType

獲得選取範圍狀態的類型。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_SEL\_TYPE](../message/ee_get_sel_type) 訊息。

```cpp
int Editor_GetSelType( HWND hwnd );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

## 返回值

返回一個下列值的組合。SEL\_TYPE\_NONE，SEL\_TYPE\_CHAR，SEL\_TYPE\_LINE，和 SEL\_TYPE\_BOX 不能相互組合。SEL\_TYPE\_KEYBOARD，SEL\_TYPE\_KEEP，和 SEL\_TYPE\_MULTI 能與其他值組合。使用 `(nSelType & SEL_TYPE_MASK)` 可以取得不含這些值的類型。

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

## 範例

以下範例會顯示選取範圍的類型。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR psz = L"No selection";
	switch( Editor_GetSelType( hwndView ) & SEL_TYPE_MASK ){
	case SEL_TYPE_CHAR:  psz = L"Characters";  break;
	case SEL_TYPE_LINE:  psz = L"Lines";  break;
	case SEL_TYPE_BOX:   psz = L"Vertical selection";  break;
	}
	MessageBoxW( hwndView, psz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 3.00 或之後的版本。
