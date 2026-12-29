# Editor\_EmptyUndoBuffer

為復原和重做命令清空緩衝區。您能直接用該內嵌函式或明確地傳送
[EE\_EMPTY\_UNDO\_BUFFER](../message/ee_empty_undo_buffer)
訊息。

```cpp
void Editor_EmptyUndoBuffer( HWND hwnd );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

## 返回值

不使用返回值。

## 範例

以下範例會在新文件中填入文字，並確保復原不會移除該文字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Minutes of the meeting\r\n\r\nDate:\r\nPeople:\r\n" );
	Editor_EmptyUndoBuffer( hwndView );
	Editor_SetModified( hwndView, FALSE );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
