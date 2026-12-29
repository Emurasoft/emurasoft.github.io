# EE\_SET\_CONFIGA

Changes to a configuration specified by an ANSI string. You can send this
message explicitly or use the
[Editor\_SetConfigA](../macro/editor_setconfiga)
inline function or the [Editor\_DocSetConfigA](../macro/editor_docsetconfiga) inline function.

```cpp
EE_SET_CONFIGA
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPCSTR) szConfigName;
```

## Parameters

`iDoc`

Specifies the index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. A one-based index should be specified at the higher word of wParam. If 0 is specified at the higher word of wParam, the currently active document will
be targeted.

`szConfigName`

Specifies a configuration by an ANSI string.

## Return Values

Returns TRUE if the configuration exists and is selected. Otherwise, returns FALSE.

## Version

Supported on EmEditor Professional Version 4.00 or later. However, the iDoc parameter is supported on Version 5.00 or later.
