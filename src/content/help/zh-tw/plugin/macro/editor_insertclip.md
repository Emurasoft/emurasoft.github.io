# Editor\_InsertClip

在剪貼簿記錄上的指定位置處插入文字。您能直接用該內嵌函式或明確地傳送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)
訊息。

```cpp
UINT Editor_InsertClip( HWND hwnd, LPCWSTR pszText, UINT iPos, UINT nFlags );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pszText`

指定要插入的文字。

`iPos`

指定要在剪貼簿記錄中插入文字的位置。如果該位置不存在，文字會被新增到末尾。

`nFlags`

指定要插入的文字的格式。如果 `iPos` 為 0，剪貼簿的內容也會被剪貼簿記錄的第一個項目取代。若要避免這種情況，請組合 CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP。

| 值 | 含義 |
| --- | --- |
| SEL\_TYPE\_CHAR | 剪貼簿格式是標準文字。 |
| SEL\_TYPE\_LINE | 剪貼簿格式是文字行。 |
| SEL\_TYPE\_BOX | 剪貼簿格式是文字的垂直選取範圍。 |
| SEL\_TYPE\_CELL | 剪貼簿格式是 CSV 文件的儲存格。 |

## 返回值

返回值是剪貼簿記錄上的新文字被插入的位置處。如果訊息失敗，返回值是 -1。

## 範例

以下範例會將選取的文字新增到剪貼簿歷史記錄的末尾。剪貼簿本身的內容不變。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 未選取任何內容
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	const UINT iPos = Editor_InsertClip( hwndView, buf.data(), (UINT)-1, SEL_TYPE_CHAR );   // -1：最後一個項目之後

	WCHAR sz[80];
	swprintf_s( sz, L"Added as entry %u.", iPos );
	Editor_SetStatusW( hwndView, sz );
}
```

## 支援版本

支援 EmEditor 9.00 或之後的版本。
