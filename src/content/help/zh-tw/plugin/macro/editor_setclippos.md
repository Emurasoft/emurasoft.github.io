# Editor\_SetClipPos

在剪貼簿記錄上設定目前的位置。您能直接用該內嵌函式或明確地傳送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)
訊息。

```cpp
UINT Editor_SetClipPos( HWND hwnd, int iPos );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iPos`

在剪貼簿記錄上指定新位置。

## 返回值

返回值是剪貼簿記錄中的新位置。如果訊息失敗，返回值是 -1。

## 範例

以下範例會插入剪貼簿歷史記錄的第二個項目。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( Editor_SetClipPos( hwndView, 1 ) == 1 ){   // 第一個項目是 0
		Editor_ExecCommand( hwndView, EEID_PASTE_HISTORY );
	}
}
```

## 支援版本

支援 EmEditor 9.00 或之後的版本。
