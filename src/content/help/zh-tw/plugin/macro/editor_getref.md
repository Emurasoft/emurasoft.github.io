# Editor\_GetRef

檢索一個指定外掛程式的參考計數。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_REF](../message/ee_get_ref) 訊息。

```cpp
int Editor_GetRef( HWND hwnd, ATOM atom );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`atom`

指定一個全域 atom (`GlobalAddAtom`)，表示外掛程式的檔案名稱，例如 `WordCount.dll`。如果外掛程式不是直接位於 PlugIns 資料夾中，請使用相對於此資料夾的路徑。

## 返回值

返回值是一個指定外掛程式的參考計數。如果返回值小於或等於零，指定的外掛程式可以安全地從 EmEditor 卸載。

## 範例

以下範例會顯示 **字數統計** 外掛程式的參考計數。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const ATOM atom = GlobalAddAtomW( L"WordCount.dll" );
	if( atom == 0 )  return;
	WCHAR sz[80];
	swprintf_s( sz, L"Reference number: %d", Editor_GetRef( hwndView, atom ) );
	GlobalDeleteAtom( atom );
	Editor_SetStatusW( hwndView, sz );
}
```
