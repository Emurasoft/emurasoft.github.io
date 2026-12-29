# Editor\_LoadConfigW

Reloads a configuration which is specified by name as a Unicode string. You can use this inline function or explicitly send the [EE\_LOAD\_CONFIGW](../message/ee_load_configw) message.

Call it after you changed the settings of the configuration with `WriteProfileBinary`. All windows of EmEditor then use the new settings. For an example, see [Settings of EmEditor (Tutorial)](../tutorial/editor_settings).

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
