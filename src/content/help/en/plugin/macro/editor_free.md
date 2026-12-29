# Editor\_Free

Frees a specified plug-in. You can use this inline function or explicitly send
the [EE\_FREE](../message/ee_free) message.

```cpp
BOOL Editor_Free( HWND hwnd, ATOM atom );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`atom`

Specifies a global atom (`GlobalAddAtom`) of the file name of the plug-in, for example `WordCount.dll`. If the plug-in is not directly in the PlugIns folder, use its path relative to this folder.

## Return Values

If the plug-in is freed, the return value is TRUE. If the plug-in is not
freed, the return value is FALSE.
