# Editor\_CloseTemp

關閉臨時文字。您能直接用該內嵌函式或明確地傳送 [EE\_EDIT\_TEMP](../message/ee_edit_temp)
訊息。

```cpp
UINT Editor_CloseTemp( HWND hwnd, UINT nEditID );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nEditID`

指定您想要關閉的臨時文字 ID。

## 返回值

不使用返回值。

## 範例

以下範例會在新的索引標籤中開啟文字，並在再次執行外掛程式時關閉該索引標籤。

```cpp
static UINT s_nTempID = 0;

void CMyFrame::OnCommand( HWND hwndView )
{
	if( s_nTempID == 0 ){
		s_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
	}
	else {
		Editor_CloseTemp( hwndView, s_nTempID );
		s_nTempID = 0;
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
