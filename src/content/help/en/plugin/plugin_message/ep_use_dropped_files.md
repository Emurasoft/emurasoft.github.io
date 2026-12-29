# EP\_USE\_DROPPED\_FILES

Queries whether the plug-in wants to use dropped files.

```
EP_USE_DROPPED_FILES
hwnd = hwndView;
wParam = 0;
lParam = 0;
```

## Parameters

`hwndView`

The window handle to the EmEditor view.

## Return Values

If the return value is TRUE, EmEditor will not open dropped
files.

If you use the [framework](../framework/index), it calls the function `UseDroppedFiles` of your class when this message comes. For an example, see [Dropped Files (Tutorial)](../tutorial/dropped_files).

## Version

Supported on Version 8.00 or later.
