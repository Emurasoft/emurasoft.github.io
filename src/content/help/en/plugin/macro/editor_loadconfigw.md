# Editor\_LoadConfigW

Reloads a configuration which is specified by name as a Unicode string. You can use this inline function or explicitly send the [EE\_LOAD\_CONFIGW](../message/ee_load_configw) message.

```cpp
BOOL Editor_LoadConfigW( HWND hwnd, LPCWSTR szConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szConfigName`

Specifies the name of a configuration to be reloaded.

## Return Values

If the specified configuration exists, the return value is TRUE. Otherwise, the return value is FALSE.
