# Editor\_SetOutlineArray

為指定的多行設定大綱級別。您能直接用該內嵌函式或明確地傳送
[EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) 訊息。

```cpp
BOOL Editor_SetOutlineArray( HWND hwnd, INT_PTR nStartLine, INT_PTR nCount, BYTE* pLevelData );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nStartLine`

指定多行的首行。

`nCount`

指定多行的行數。

`pLevelData`

指定決定大綱級別的位元組陣列。

## 返回值

返回值是 FALSE 如果沒有變更。否則，返回值是 TRUE。非常大的文件 (EI\_IS\_LARGE\_DOC 返回 TRUE) 不會被變更。

## 範例

以下範例會一次設定前四行的大綱級別。第一行和第三行可以摺疊。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );
	BYTE aLevels[] = { 0, 1, 0, 1 };
	Editor_SetOutlineArray( hwndView, 0, _countof( aLevels ), aLevels );
	Editor_Redraw( hwndView, TRUE );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 13 或之後的版本。
