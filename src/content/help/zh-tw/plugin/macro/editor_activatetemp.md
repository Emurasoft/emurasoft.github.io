# Editor\_ActivateTemp

將已存在的臨時文字設為使用中。您能直接用該內嵌函式或明確地傳送 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 訊息。

```cpp
UINT Editor_ActivateTemp( HWND hwnd, UINT nEditID, const POINT_PTR* pptInitialCaret = NULL );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nEditID`

指定您想要設為使用中的臨時文字的 ID。ID 不能是 0。如果是 0，EmEditor 會改用視窗中的第一個一般文件。

`pptInitialCaret`

指定初始游標位置。

## 返回值

如果找到臨時文字，返回值是該臨時文字的 ID (`nEditID`)。否則，返回值是零。

## 範例

以下範例會在第一次執行時於新的索引標籤中開啟文字，並在下一次執行時啟用同一個索引標籤。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nTempID != 0 && Editor_ActivateTemp( hwndView, m_nTempID ) != 0 )  return;
	m_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}
```

請將這一行加入類別：

```cpp
UINT m_nTempID = 0;
```

ID 只屬於一個視窗，因此它是類別的成員，而不是靜態變數。

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
