# EE\_LOAD\_CONFIGW

Reloads a configuration of which name is specified by a Unicode string. You
can send this message explicitly or use the
[Editor\_LoadConfigW](../macro/editor_loadconfigw)
inline function.

```cpp
EE_LOAD_CONFIGW
wParam = 0;
lParam = (LPARAM) (LPCWSTR) szConfigName;
```

## Parameters

`szConfigName`

Specifies the name of a configuration to be reloaded.

## Return Values

Returns TRUE if the configuration exists and is reloaded, or FALSE if the configuration does not exist.
