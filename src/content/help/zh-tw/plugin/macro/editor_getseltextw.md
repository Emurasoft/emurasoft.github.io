# Editor\_GetSelTextW

檢索被選取的 Unicode 文字。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_SEL\_TEXTW](../message/ee_get_sel_textw) 訊息。

```cpp
UINT_PTR Editor_GetSelTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nBufferSize`

指定要複製到緩衝區的最大字元數，包括空字元。

`szBuffer`

指標至會接收文字的緩衝區。

## 返回值

如果 `nBufferSize` 為零，那以字元為單位的返回值是一個會接收文字的緩衝區的必需大小。如果 `nBufferSize` 為非零，不使用返回值。

## 範例

以下範例會移除選取文字前後的空格和 Tab。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 未選取任何內容
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	StrTrimW( buf.data(), L" \t" );
	Editor_InsertW( hwndView, buf.data() );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
