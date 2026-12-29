# EP\_GET\_VERSION

Retrieves the plug-in version.

```
EP_GET_VERSION
hwnd = hwndParent;
wParam = cb;
lParam = szVersion;
```

## Parameters

`hwndParent`

The window handle of the Plug-ins Settings dialog box.

`cb`

Specifies the maximum number of characters to copy to the buffer, including
the NULL character.

`szVersion`

Pointer to the buffer that will receive the text.

## Return Values

The return value is the required size for a buffer that can receive the
text.

## Remarks

EP\_GET\_VERSION is defined as EP\_GET\_VERSIONW (szVersion is LPWSTR) when \_UNICODE is defined, and as EP\_GET\_VERSIONA (szVersion is LPSTR) otherwise. EmEditor sends EP\_GET\_VERSIONW first, and sends EP\_GET\_VERSIONA if the plug-in does not return a version. If neither returns a version, EmEditor displays the file version of the plug-in DLL.

If you use the [framework](../framework/index), do not handle this message. Set `_IDS_VER` in your class instead. See [CETLFrame Member Variables](../member_variables/index).

For an example without the framework, see [A Plug-in without the Framework (Tutorial)](../tutorial/no_framework).
