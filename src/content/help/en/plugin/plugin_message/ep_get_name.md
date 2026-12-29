# EP\_GET\_NAME

Retrieves the plug-in name.

```
EP_GET_NAME
hwnd = hwndParent;
wParam = cb;
lParam = szName;
```

## Parameters

`hwndParent`

The window handle of the Plug-ins Settings dialog box.

`cb`

Specifies the maximum number of characters to copy to the buffer, including
the NULL character.

`szName`

Pointer to the buffer that will receive the text.

## Return Values

The return value is the required size for a buffer that can receive the
text.

## Remarks

EP\_GET\_NAME is defined as EP\_GET\_NAMEW (szName is LPWSTR) when \_UNICODE is defined, and as EP\_GET\_NAMEA (szName is LPSTR) otherwise. EmEditor sends EP\_GET\_NAMEW first, and sends EP\_GET\_NAMEA if the plug-in does not return a name.

If you use the [framework](../framework/index), do not handle this message. Set `_IDS_NAME` in your class instead. See [CETLFrame Member Variables](../member_variables/index).

For an example without the framework, see [A Plug-in without the Framework (Tutorial)](../tutorial/no_framework).
