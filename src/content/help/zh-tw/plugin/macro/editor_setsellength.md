# Editor\_SetSelLength

變更選區的字元長度。您能直接用該內嵌函式或明確地傳送
[EE\_SET\_SEL\_LENGTH](../message/ee_set_sel_length)
訊息。

```cpp
void Editor_SetSelLength( HWND hwnd, UINT_PTR nLen );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nLen`

指定所選內容的字元長度。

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
