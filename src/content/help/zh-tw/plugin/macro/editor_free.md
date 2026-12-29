# Editor\_Free

釋放一個指定的外掛程式。您能直接用該內嵌函式或明確地傳送 [EE\_FREE](../message/ee_free) 訊息。

EmEditor 不會檢查外掛程式的參考計數。如果其他外掛程式可能正在使用它，請先使用 [EE\_GET\_REF](../message/ee_get_ref) 檢查參考計數。外掛程式不能釋放自己。

```cpp
BOOL Editor_Free( HWND hwnd, ATOM atom );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`atom`

指定一個全域 atom (`GlobalAddAtom`)，表示外掛程式的檔案名稱，例如 `WordCount.dll`。如果外掛程式不是直接位於 PlugIns 資料夾中，請使用相對於此資料夾的路徑。

## 返回值

如果外掛程式被釋放，返回值是 TRUE。如果外掛程式沒有被釋放，返回值是 FALSE。

## 範例

以下範例會在沒有其他外掛程式使用時釋放外掛程式 WordCount.dll。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const ATOM atom = GlobalAddAtomW( L"WordCount.dll" );
	if( Editor_GetRef( hwndView, atom ) <= 0 ){   // 沒有其他外掛程式使用它
		const BOOL b = Editor_Free( hwndView, atom );
		Editor_SetStatusW( hwndView, b ? L"The plug-in was freed." : L"The plug-in is not loaded." );
	}
	GlobalDeleteAtom( atom );
}
```
