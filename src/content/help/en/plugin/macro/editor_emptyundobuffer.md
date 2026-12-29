# Editor\_EmptyUndoBuffer

Empties the buffer for the Undo and Redo commands. You can use this inline function or explicitly send the
[EE\_EMPTY\_UNDO\_BUFFER](../message/ee_empty_undo_buffer)
message.

```cpp
void Editor_EmptyUndoBuffer( HWND hwnd );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

## Return Values

The return value is not used.

## Examples

The following example fills in a new document, and makes sure that Undo does not remove the text.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Minutes of the meeting\r\n\r\nDate:\r\nPeople:\r\n" );
	Editor_EmptyUndoBuffer( hwndView );
	Editor_SetModified( hwndView, FALSE );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
