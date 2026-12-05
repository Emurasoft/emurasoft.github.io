# Editor\_LoadConfigW

Reloads a configuration which is specified by name as a Unicode string. You can use this inline function or explicitly send the [EE\_LOAD\_CONFIGW](../message/ee_load_configw) message.

```cpp
Editor_LoadConfigW( HWND hwnd, LPCWSTR szConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szConfigName`

Specifies the name of a configuration to be reloaded.

## Return Values

The return value is not used.
