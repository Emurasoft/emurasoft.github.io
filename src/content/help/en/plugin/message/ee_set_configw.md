# EE\_SET\_CONFIGW

Changes to a configuration specified by a Unicode string. You can send this
message explicitly or use the
[Editor\_SetConfigW](../macro/editor_setconfigw)
inline function or the [Editor\_DocSetConfigW](../macro/editor_docsetconfigw) inline function.

```cpp
EE_SET_CONFIGW
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPCWSTR) szConfigName;
```

## Parameters

`iDoc`

Specifies the index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. A one-based index should be specified at the higher word of wParam. If 0 is specified at the higher word of wParam, the currently active document will
be targeted.

`szConfigName`

Specifies a configuration by a Unicode string.

## Return Values

Returns TRUE if the configuration exists and is selected. Otherwise, returns FALSE.

## Version

Supported on EmEditor Professional Version 3.00 or later. However, the iDoc parameter is supported on Version 5.00 or later.
