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

|     |     |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## Return Values

Returns the major version number multiplied by 10000, plus the minor version number multiplied by 1000, plus the third part of the version number. For instance, if the version number is 25.1.907, the return value will be 251907.
