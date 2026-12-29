# EE\_GET\_CONFIGA

Retrieves the selected configuration name by an ANSI string. You can send
this message explicitly or use the [Editor\_DocGetConfigA](../macro/editor_docgetconfiga) inline function or the
[Editor\_GetConfigA](../macro/editor_getconfiga) inline function.

```cpp
EE_GET_CONFIGA
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPSTR) szConfigName;
```

## Parameters

`iDoc`

Specifies the index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. A one-based index should be specified at the higher word of wParam. If 0 is specified at the higher word of wParam, the currently active document will
be targeted.

`szConfigName`

Specifies a buffer that will receive the configuration name. The buffer
size must be at least MAX\_CONFIG\_NAME bytes.

## Return Values

The return value is not used.
