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
