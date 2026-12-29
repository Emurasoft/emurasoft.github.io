# Editor\_GetAttr

在指定位置檢索組態與屬性。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_ATTR](../message/ee_get_attr)
訊息。

```cpp
BOOL Editor_GetAttr( HWND hwnd, ATTR_INFO* pAI );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pAI`

指標指向 [ATTR\_INFO](../structure/attr_info) 結構。

## 返回值

如果成功，返回值是 TRUE；如果不成功，返回值是 FALSE。

## 範例

以下範例會顯示游標是否位於註解中。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	ATTR_INFO ai = { 0 };
	ai.cbSize = sizeof( ai );
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &ai.ptLogical );
	ai.nFlags = AI_NEED_ALL;
	if( Editor_GetAttr( hwndView, &ai ) ){
		MessageBoxW( hwndView, ( ai.nAttr & ATTR_COMMENT ) ? L"This is a comment." : L"This is not a comment.", L"My Plug-in", MB_OK );
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
