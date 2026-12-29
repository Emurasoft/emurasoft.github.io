# Editor\_InsertStringW

把一個 Unicode 字串插入到目前的游標位置處。取決於目前的屬性，這可能會覆寫已存在的字串。您能直接用該內嵌函式或明確地傳送 [EE\_INSERT\_STRINGW](../message/ee_insert_stringw) 訊息。

```cpp
void Editor_InsertStringW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szString`

指定要插入的字串。

`bKeepDestReturnType`

指定保持目標換行方式 (僅 CR，僅 LF，或 CR 以及 LF) 。當該參數被省略時，EmEditor 會保持在 szString 參數中指定的換行方式。

## 返回值

不使用返回值。

## 範例

以下範例會在選取的文字前後加上雙引號。在覆寫模式下，選取範圍之後的字元也會被覆寫。若要一律插入文字，請使用 [Editor\_InsertW](editor_insertw)。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 未選取任何內容
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	const std::wstring str = std::wstring( L"\"" ) + buf.data() + L"\"";
	Editor_InsertStringW( hwndView, str.c_str() );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
