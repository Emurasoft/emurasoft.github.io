# Editor\_EmptyUndoBuffer

为撤消和重做命令清空缓冲区。你能直接用该内联函数或明确地发送
[EE\_EMPTY\_UNDO\_BUFFER](../message/ee_empty_undo_buffer)
消息。

```cpp
void Editor_EmptyUndoBuffer( HWND hwnd );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

## 返回值

不使用返回值。

## 示例

下面的示例在新文档中填入文本，并确保执行撤消时不会删除该文本。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Minutes of the meeting\r\n\r\nDate:\r\nPeople:\r\n" );
	Editor_EmptyUndoBuffer( hwndView );
	Editor_SetModified( hwndView, FALSE );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
