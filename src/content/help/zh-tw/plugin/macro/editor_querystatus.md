# Editor\_QueryStatus

查詢命令的狀態，包括命令是否已啟用，以及是否處於已勾選的狀態。您能直接用該內嵌函式或明確地傳送 [EE\_QUERY\_STATUS](../message/ee_query_status) 訊息。

```cpp
BOOL Editor_QueryStatus( HWND hwnd, UINT nCmdID, BOOL* pbChecked );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nCmdID`

狀態被查詢的命令的識別碼。請參考
[命令 ID](../cmdid/index)。

`pbChecked`

指標指向一個接收勾選狀態的變數 (TRUE 表示命令已被勾選，FALSE 則表示命令沒有被勾選) 。此參數不能是 NULL。如果是 NULL，返回值是零。

## 返回值

如果命令被啟用，返回值就不是零。如果命令沒有被啟用，返回值是零。

## 範例

如果 **段落標記** 已關閉，以下範例會將其開啟。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BOOL bChecked = FALSE;
	const BOOL bEnabled = Editor_QueryStatus( hwndView, EEID_VIEW_MARKS, &bChecked );
	if( bEnabled && !bChecked ){
		Editor_ExecCommand( hwndView, EEID_VIEW_MARKS );
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
