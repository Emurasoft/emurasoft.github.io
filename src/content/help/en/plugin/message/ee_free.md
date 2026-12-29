# EE\_FREE

Frees a specified plug-in. You can send this message explicitly or by using
the [Editor\_Free](../macro/editor_free) inline function.

```cpp
EE_FREE
wParam = 0;
lParam = (LPARAM)(ATOM)atom;
```

## Parameters

`atom`

Specifies a global atom (`GlobalAddAtom`) of the file name of the plug-in, for example `WordCount.dll`. If the plug-in is not directly in the PlugIns folder, use its path relative to this folder.

## Return Values

If the plug-in is freed, the return value is TRUE. If the plug-in is not
freed, the return value is FALSE.
