# Editor\_RotateClip

輪換剪貼簿記錄的項目。剪貼簿的內容會被新的第一個項目取代。您能直接用該內嵌函式或明確地傳送 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 訊息。

在 26.5.3 和更早的版本中，請不要使用此函式。它會損壞被移動項目的文字，EmEditor 可能會意外關閉。請改為傳送 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 並指定 CI\_MOVE\_CLIP，如以下範例所示。

```cpp
UINT Editor_RotateClip( HWND hwnd, int iDirection );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iDirection`

指定旋轉的方向。如果此值為正，第一個（最新的）項目會移到剪貼簿記錄的末尾。如果此值為負，最後一個項目會移到最前面。如果此值為 0，剪貼簿記錄不會變更。

## 返回值

如果成功的話，返回值是 1。如果剪貼簿記錄為空或 `iDirection` 為 0，返回值是 -1。

## 範例

以下範例會插入剪貼簿歷史記錄的第一個項目，並使用 CI\_MOVE\_CLIP 將它移到末尾。再次執行外掛程式時，會插入下一個項目。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT nFlags = 0;
	const UINT nSize = Editor_GetClip( hwndView, NULL, 0, 0, &nFlags );
	if( nSize == (UINT)-1 )  return;   // 歷史記錄是空的
	std::vector<WCHAR> buf( nSize );
	nFlags = 0;
	Editor_GetClip( hwndView, buf.data(), nSize, 0, &nFlags );
	Editor_InsertW( hwndView, ( std::wstring( buf.data() ) + L"\n" ).c_str(), true );

	UINT nCount = 1;   // 項目的數目
	while( Editor_GetClip( hwndView, NULL, 0, nCount, &nFlags ) != (UINT)-1 )  nCount++;
	CLIP_INFO ci = { 0 };
	ci.cbSize = sizeof( ci );
	ci.nAction = CI_MOVE_CLIP;
	ci.iPos = 0;   // 從第一個位置
	ci.nFlags = nCount - 1;   // 到最後一個位置
	SendMessage( hwndView, EE_CLIP_HISTORY, 0, (LPARAM)&ci );
}
```

## 支援版本

支援 EmEditor 9.00 或之後的版本。
