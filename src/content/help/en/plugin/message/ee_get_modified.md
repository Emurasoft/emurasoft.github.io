# EE\_GET\_MODIFIED

Retrieves the modified state of the text. You can send this message
explicitly or use the [Editor\_GetModified](../macro/editor_getmodified) inline function or [Editor\_DocGetModified](../macro/editor_docgetmodified) inline function.

```cpp
EE_GET_MODIFIED
wParam = (WPARAM) MAKEWPARAM(0, iDoc+1);
lParam = hDoc;
```

## Parameters

`iDoc`

Specifies the index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. A one-based index should be specified at the higher word of wParam. If 0 is specified at the higher word of wParam, the currently active document will
be targeted.

`hDoc`

Optionally, specifies the handle to the target document. iDoc must be zero if you specify this parameter.

## Return Values

If the text is modified, the return value is TRUE. If the text is not
modified, the return value is FALSE.
