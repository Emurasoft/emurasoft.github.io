# Editor\_GetTextW

檢索文件文字。如果文件包含超過 `0x7fffffff` 個 UTF-16 程式碼單元，文字會被截斷至該長度。在快速檢視模式中，不會檢索這樣的文件，傳回值為 0。您可以使用此內嵌函式，或是明確傳送 [EE\_GET\_TEXTW](../message/ee_get_textw) 訊息。

```cpp
UINT_PTR Editor_GetTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 參數

`hwnd`

指定 EmEditor 的檢視或框架視窗控制代碼。

`nBufferSize`

緩衝區容量，以 `WCHAR` 元素為單位，包含結尾的空字元（null）所需空間。

`szBuffer`

指向接收文件文字之緩衝區的指標。

## 返回值

如果 `nBufferSize` 為 0，傳回所需的緩衝區大小，以 `WCHAR` 元素數表示，包含終止的空字元。如果文件包含超過 `0x7fffffff` 個 UTF-16 程式碼單元，傳回值為 `0x80000000` (在快速檢視模式中為 0)。

如果 `nBufferSize` 不為 0，傳回複製到緩衝區的 `WCHAR` 元素數。此數字包含終止的空字元，但在快速檢視中不包含。複製的文字一律以空字元結尾，因此請使用 `wcslen()` 取得其長度。如果緩衝區太小，文字會被截斷。在 26.5.3 和更早的版本中，除了快速檢視模式以外，此時返回值為 0，且文字不完整。

若發生錯誤，或文件正在開啟或儲存，或正在執行 CSV 驗證，則傳回 0。

## 範例

以下範例會取得文件的文字，並顯示字元數。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 先取得緩衝區的大小。此大小包含終止的空字元。
	const UINT_PTR nSize = Editor_GetTextW( hwndView, 0, NULL );
	if( nSize == 0 )  return;
	std::vector<WCHAR> buf( nSize );
	if( Editor_GetTextW( hwndView, nSize, buf.data() ) == 0 )  return;

	WCHAR sz[80];
	swprintf_s( sz, L"The document has %Iu characters, including newlines.", wcslen( buf.data() ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional v26.2.7 或之後的版本。
