# EE\_GET\_CONFIGW

Retrieves the selected configuration name by a Unicode string. You can send
this message explicitly or use the [Editor\_DocGetConfigW](../macro/editor_docgetconfigw) inline function or the
[Editor\_GetConfigW](../macro/editor_getconfigw)
inline function.

To read the settings of a configuration, such as the tab columns, see [Settings of EmEditor (Tutorial)](../tutorial/editor_settings).

```cpp
EE_GET_CONFIGW
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPWSTR) szConfigName;
```

## Parameters

`iDoc`

Specifies the index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. A one-based index should be specified at the higher word of wParam. If 0 is specified at the higher word of wParam, the currently active document will
be targeted.

`szConfigName`

Specifies a buffer that will receive the configuration name. The buffer
size must be at least MAX\_CONFIG\_NAME in words.

## Return Values

The return value is not used.
