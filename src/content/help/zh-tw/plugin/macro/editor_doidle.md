# Editor\_DoIdle

重新整理工具列，視窗標題，索引標籤及其他。您能直接用該內嵌函式或明確地傳送 [EE\_DO\_IDLE](../message/ee_do_idle) 訊息。

```cpp
void Editor_DoIdle( HWND hwnd, BOOL bResetTab );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`bResetTab`

重新整理索引標籤。

## 返回值

不使用返回值。

## 範例

以下範例會插入 1 到 5 的數字，並在每個數字之後重新整理工具列和標題。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	for( int i = 1; i <= 5; i++ ){
		WCHAR sz[20];
		swprintf_s( sz, L"%d ", i );
		Editor_InsertW( hwndView, sz );
		Editor_DoIdle( hwndView, FALSE );
		Sleep( 200 );
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
