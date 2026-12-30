# Editor\_SetSelLength

變更選取範圍的字元長度。您能直接用該內嵌函式或明確地傳送
[EE\_SET\_SEL\_LENGTH](../message/ee_set_sel_length)
訊息。

```cpp
void Editor_SetSelLength( HWND hwnd, UINT_PTR nLen );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nLen`

以字元為單位指定選取範圍的長度。CR+LF 計為兩個字元。新的選取範圍從目前選取範圍的開頭開始；如果沒有選取任何內容，則從游標位置開始。如果此參數為 0，會取消選取，游標會移動到選取範圍的開頭。游標會停留在新的選取範圍的開頭，但在快速檢視模式中會移動到結尾。

## 返回值

不使用返回值。

## 範例

以下範例會從選取範圍的開頭選取 5 個字元。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetSelLength( hwndView, 5 );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
