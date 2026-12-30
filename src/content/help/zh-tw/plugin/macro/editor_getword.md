# Editor\_GetWord

檢索游標位置處的一個單字。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_WORD](../message/ee_get_word) 訊息。

```cpp
UINT_PTR Editor_GetWord( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nBufferSize`

用字元數指定複製到緩衝區的最大字元數，包括空字元。

`szBuffer`

指標指向會接收文字的緩衝區。

## 返回值

返回值是接收文字所需的緩衝區大小，以字元為單位，包括終止空字元。如果 `nBufferSize` 小於此大小，緩衝區不會接收整個單字，而且可能為空。在 26.5.3 和更早的版本中，如果在快速檢視模式中選取了文字，則檢索的是選取的文字，而不是單字。

## 範例

以下範例會顯示游標位置的單字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetWord( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 沒有單字
	std::vector<WCHAR> buf( nSize );
	Editor_GetWord( hwndView, nSize, buf.data() );
	MessageBoxW( hwndView, buf.data(), L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 10.00 或之後的版本。
