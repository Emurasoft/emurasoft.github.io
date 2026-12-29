# Editor\_GetUnicodeName

檢索指定字元或字串的 Unicode 名。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_UNICODE\_NAME](../message/ee_get_unicode_name) 訊息。

```cpp
int Editor_GetUnicodeName( HWND hwnd, LPWSTR pBuf, int cchBuf, LPCWSTR pstrSrc, int cchSrc );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pBuf`

指定指標指向的能檢索 Unicode 名的緩衝區。

`cchBuf`

以位元組為單位指定緩衝區大小，包括終止空字元。

`pstrSrc`

指定源字元或字串。

`cchSrc`

指定在 `pstrSrc` 中指定的字元數。如果指定 -1，`pstrSrc` 必須以 NULL 結尾，並使用其長度。

## 返回值

如果 `cchBuf` 是零，那返回值則是用字元數表示的一個會接收文字的緩衝區的必需大小，包括終止 NULL。如果 `cchBuf` 不是零，返回值是複製到緩衝區的字元數，不包括終止 NULL。如果 `pstrSrc` 為 NULL，返回值是 0。

## 範例

以下範例會顯示選取字元的 Unicode 名稱。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 未選取任何內容
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	WCHAR szName[1024] = { 0 };
	Editor_GetUnicodeName( hwndView, szName, _countof( szName ), buf.data(), -1 );
	MessageBoxW( hwndView, szName, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 19.1 或之後的版本。
