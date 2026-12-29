# Editor\_Redraw

在 EmEditor 中允許或禁止重繪變更。您能直接用該內嵌函式或明確地傳送
[EE\_REDRAW](../message/ee_redraw) 訊息。

```cpp
void Editor_Redraw( HWND hwnd, BOOL bRedraw );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`bRedraw`

指定重繪狀態。如果該參數是 TRUE，內容會在發生變更之後被重繪。如果該參數是 FALSE，內容將不能在發生變更之後被重繪。如果沒有停止重繪，TRUE 不會執行任何動作。呼叫次數不會計算：以 TRUE 呼叫一次，就會結束先前所有以 FALSE 進行的呼叫。

## 返回值

不使用返回值。

## 範例

以下範例會插入 1,000 行。在插入所有行之前不會重新繪製視窗，因此速度更快。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Redraw( hwndView, FALSE );
	for( int i = 1; i <= 1000; i++ ){
		WCHAR sz[40];
		swprintf_s( sz, L"Line %d\r\n", i );
		Editor_InsertW( hwndView, sz );
	}
	Editor_Redraw( hwndView, TRUE );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
