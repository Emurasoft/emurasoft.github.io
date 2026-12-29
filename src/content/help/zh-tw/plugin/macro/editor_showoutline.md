# Editor\_ShowOutline

顯示或隱藏大綱。您能直接用該內嵌函式或明確地傳送 [EE\_SHOW\_OUTLINE](../message/ee_show_outline) 訊息。

```cpp
void Editor_ShowOutline( HWND hwnd, WPARAM nFlags );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nFlags`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| SHOW\_OUTLINE\_SHOW | 顯示大綱。 |
| SHOW\_OUTLINE\_HIDE | 隱藏大綱。 |

## 返回值

不使用返回值。

如果文件以磁碟式模式開啟 (EI\_IS\_LARGE\_DOC 返回 TRUE) 或處於快速檢視模式，則不執行任何動作。

此設定不會儲存。切換到其他文件時，EmEditor 會重新使用該文件的組態設定。若要保留大綱，請在 EVENT\_DOC\_SEL\_CHANGED 中呼叫此函式。

## 範例

以下範例會顯示大綱導引，並在再次執行外掛程式時將其隱藏。

```cpp
static bool s_bShow = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bShow = !s_bShow;
	Editor_ShowOutline( hwndView, s_bShow ? SHOW_OUTLINE_SHOW : SHOW_OUTLINE_HIDE );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
