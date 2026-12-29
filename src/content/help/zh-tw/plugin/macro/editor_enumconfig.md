# Editor\_EnumConfig

列舉可用的組態。您能直接用該內嵌函式或明確地傳送 [EE\_ENUM\_CONFIG](../message/ee_enum_config) 訊息。

```cpp
size_t Editor_EnumConfig( HWND hwnd, LPWSTR pBuf, size_t cchBuf );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`cchBuf`

用字元數指定緩衝區大小。要注意的是兩個空字元會被新增到組態清單末尾。如果指定的數值為 0，該訊息會返回檢索組態清單的必需大小。

`pBuf`

指定指標指向緩衝區來檢索組態清單。在這個緩衝區內，由一個空字元分隔的可用的組態清單會被檢索。兩個空字元會被新增到組態清單末尾。如果 `cchBuf` 為 0，`pBuf` 可以是 NULL。

## 返回值

返回值是檢索組態清單的必需大小。

## 範例

以下範例會顯示所有組態的名稱。名稱之間以空字元分隔。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const size_t cch = Editor_EnumConfig( hwndView, NULL, 0 );
	std::vector<WCHAR> buf( cch + 1 );
	Editor_EnumConfig( hwndView, buf.data(), cch );

	std::wstring str;
	for( LPCWSTR p = buf.data(); *p; p += wcslen( p ) + 1 ){
		str += p;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
