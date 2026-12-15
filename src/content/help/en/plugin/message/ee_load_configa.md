# EE\_LOAD\_CONFIGA

Reloads a configuration of which name is specified by an ANSI string. You can
send this message explicitly or use the
[Editor\_LoadConfigA](../macro/editor_loadconfiga)
inline function.

```cpp
EE_LOAD_CONFIGA
wParam = 0;
lParam = (LPARAM) (LPCSTR) szConfigName;
```

## Parameters

`szConfigName`

Specifies the name of a configuration to be reloaded.

## Return Values

Returns TRUE if the configuration exists and is reloaded, or FALSE if the configuration does not exist.
