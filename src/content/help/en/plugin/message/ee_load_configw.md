# EE\_LOAD\_CONFIGW

Reloads a configuration whose name is specified by a Unicode string. You
can send this message explicitly or use the
[Editor\_LoadConfigW](../macro/editor_loadconfigw)
inline function.

Call it after you changed the settings of the configuration with `WriteProfileBinary`. All windows of EmEditor then use the new settings. For an example, see [Settings of EmEditor (Tutorial)](../tutorial/editor_settings).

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
