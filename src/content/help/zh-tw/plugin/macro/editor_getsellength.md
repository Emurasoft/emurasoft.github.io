# Editor\_GetSelLength

檢索所選取文字的長度。您可以使用此內嵌函式，或明確傳送 [EE\_GET\_SEL\_LENGTH](../message/ee_get_sel_length) 訊息。

```cpp
UINT_PTR Editor_GetSelLength( HWND hwnd, size_t nMaxLen = 0 );
```

## 參數

`hwnd`

指定 EmEditor 的視窗（檢視或框架）的視窗控制代碼。

`nMaxLen`

指定最大長度。如果長度超過此值，則返回該值。如果此參數為 0 或省略，則不限制長度。

## 返回值

返回值為所選取文字的長度。

## 範例

以下範例會在狀態列上顯示選取的字元數。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu characters are selected.", Editor_GetSelLength( hwndView ) );
	Editor_SetStatusW( hwndView, sz );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 26.1 或更新版本。
