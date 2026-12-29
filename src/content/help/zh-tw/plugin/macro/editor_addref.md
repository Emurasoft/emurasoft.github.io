# Editor\_AddRef

遞增外掛程式的參考計數。您能直接用該內嵌函式或明確地傳送 [EE\_ADD\_REF](../message/ee_add_ref) 訊息。

```cpp
int Editor_AddRef( HWND hwnd, HINSTANCE hInstance );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`hInstance`

為外掛程式指定執行個體控制代碼。

## 返回值

返回值是外掛程式在遞增後的參考計數。如果返回值小於或等於零的話，指定的外掛程式可以安全地從 EmEditor 卸載。

## 範例

以下範例會遞增外掛程式本身的參考計數，然後再遞減。如果在一段時間內（例如執行緒執行期間）不能讓 EmEditor 卸載外掛程式，請使用此方法。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nRef = Editor_AddRef( hwndView, EEGetInstanceHandle() );   // 從現在開始，外掛程式必須保持載入
	const int nRef2 = Editor_Release( hwndView, EEGetInstanceHandle() );   // 可以再次卸載外掛程式

	WCHAR sz[80];
	swprintf_s( sz, L"With the reference: %d, without it: %d", nRef, nRef2 );
	Editor_SetStatusW( hwndView, sz );
}
```
