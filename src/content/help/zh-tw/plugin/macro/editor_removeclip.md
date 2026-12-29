# Editor\_RemoveClip

在剪貼簿記錄上的指定位置處刪除文字。您能直接用該內嵌函式或明確地傳送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)
訊息。

```cpp
UINT Editor_RemoveClip( HWND hwnd, UINT iPos, UINT nFlags );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iPos`

指定剪貼簿記錄上的位置。

`nFlags`

指定下列值之一。如果 `iPos` 為 0，剪貼簿的內容也會被剪貼簿記錄的第一個項目取代。若要避免這種情況，請組合 CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP。

| 值 | 含義 |
| --- | --- |
| SEL\_TYPE\_CHAR | 從剪貼簿記錄中刪除該項目。 |
| SEL\_TYPE\_LINE | 如果該項目是文字行，則將其變更為標準文字。該項目不會被刪除。 |
| SEL\_TYPE\_BOX | 如果該項目是文字的垂直選取範圍，則將其變更為標準文字。該項目不會被刪除。 |

## 返回值

返回值是剪貼簿記錄上文字被刪除的位置。如果訊息沒有成功，返回值是 -1。

## 範例

以下範例會刪除剪貼簿歷史記錄的所有項目。剪貼簿本身的內容不變。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	while( Editor_RemoveClip( hwndView, 0, SEL_TYPE_CHAR | CI_FLAG_NO_UPDATE_REAL_CLIP ) != (UINT)-1 ){
	}
	Editor_SetStatusW( hwndView, L"The Clipboard history is empty." );
}
```

## 支援版本

支援 EmEditor 9.00 或之後的版本。
