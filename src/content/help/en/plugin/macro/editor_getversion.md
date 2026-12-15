# Editor\_GetVersion

Returns the version number. You can use this inline function or explicitly send
the [EE\_GET\_VERSION](../message/ee_get_version)
message.

```cpp
UINT Editor_GetVersion( HWND hwnd );
UINT Editor_GetVersionEx( HWND hwnd, UINT* pnProductType );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pnProductType`

Specifies a pointer to an unsigned integer value. This message returns one of the
following value.

| Value | Meaning |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## Return Values

Returns the version number as major × 10000 + minor × 1000 + revision. For instance, if the version number is 25.1.907, the return value will be 251907.
