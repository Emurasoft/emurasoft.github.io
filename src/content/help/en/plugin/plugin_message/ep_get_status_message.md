# EP\_GET\_STATUS\_MESSAGE

Retrieves the status bar text combined with the toolbar tooltip text with \\n.

```
EP_GET_STATUS_MESSAGE
hwnd = hwndParent;
wParam = cch;
lParam = (LPARAM) (LPWSTR) szText;
```

## Parameters

`hwndParent`

The window handle to the EmEditor view. This value can be NULL.

`cch`

Specifies the maximum number of characters to copy to the buffer, including
the NULL character.

`szText`

Pointer to the buffer that will receive the text.

## Return Values

The return value is the required size for a buffer that can receive the
text.

## Remarks

EmEditor sends this message when the [GetStatusMessageID](../exports/index) export function returns zero.

If you use the [framework](../framework/index), do not handle this message. Set `_IDS_STATUS` in your class instead. See [CETLFrame Member Variables](../member_variables/index).

For an example without the framework, see [A Plug-in without the Framework (Tutorial)](../tutorial/no_framework).
