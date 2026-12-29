# Editor\_GetActiveString

檢索滑鼠指標處的使用中的字串 (例如 URL 或郵件地址)。如果沒有使用中的字串，或處於快速檢視模式，則字串為空。您能用這個內嵌函式或明確地傳送 [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) 訊息。

```cpp
int Editor_GetActiveString( HWND hwnd, ACTIVE_STRING_INFO* pInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pInfo`

指標指向 [ACTIVE\_STRING\_INFO](../structure/active_string_info) 結構。

## 返回值

返回要檢索包含終止 NULL 字元的使用中的字串所需的緩衝區字元數。

## 範例

以下範例會顯示滑鼠指標處的連結。請在滑鼠指標位於連結上時，用快速鍵執行它。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[1024] = { 0 };
	ACTIVE_STRING_INFO asi = { 0 };
	asi.cbSize = sizeof( asi );
	asi.pBuf = sz;
	asi.cchBuf = _countof( sz );
	Editor_GetActiveString( hwndView, &asi );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 16.9 或之後的版本。
