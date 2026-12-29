# Editor\_GetVersion

返回版本號。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_VERSION](../message/ee_get_version)
訊息。

```cpp
UINT Editor_GetVersion( HWND hwnd );
UINT Editor_GetVersionEx( HWND hwnd, UINT* pnProductType );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pnProductType`

指定一個指標指向無符號整數值。這個訊息返回下列值之一。

| 值 | 含義 |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## 返回值

返回以 主版本 × 10000 + 次版本 × 1000 + 修訂版本 計算的版本號。例如，如果版本號為 25.1.907，則返回值將為 251907。

## 範例

以下範例會顯示 EmEditor 的版本，並檢查是否為 26.5 或之後的版本。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nVersion = Editor_GetVersion( hwndView );   // 版本 26.5.3 為 265003
	WCHAR sz[80];
	swprintf_s( sz, L"%u: %s", nVersion, nVersion >= 265000 ? L"supported" : L"not supported" );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
