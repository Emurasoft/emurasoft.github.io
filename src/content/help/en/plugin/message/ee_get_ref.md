# EE\_GET\_REF

Retrieves the reference number of a specified plug-in. You can send this
message explicitly or use the
[Editor\_GetRef](../macro/editor_getref) inline function.

```cpp
EE_GET_REF
wParam = 0;
lParam = (LPARAM)(ATOM)atom;
```

## Parameters

`atom`

Specifies a global atom (`GlobalAddAtom`) of the file name of the plug-in, for example `WordCount.dll`. If the plug-in is not directly in the PlugIns folder, use its path relative to this folder.

## Return Values

The return value is the reference number of a specified plug-in. If the
return value is zero or less, the specified plug-in can be safely unloaded from
EmEditor.
