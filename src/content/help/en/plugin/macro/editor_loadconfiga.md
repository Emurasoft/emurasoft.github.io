# Editor\_LoadConfigA

Reloads a configuration which is specified by name as an ANSI string. You can use this inline function or explicitly send the [EE\_LOAD\_CONFIGA](../message/ee_load_configa) message.

Call it after you changed the settings of the configuration with `WriteProfileBinary`. All windows of EmEditor then use the new settings. For an example, see [Settings of EmEditor (Tutorial)](../tutorial/editor_settings).

```cpp
BOOL Editor_LoadConfigA( HWND hwnd, LPCSTR szConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szConfigName`

Specifies the name of a configuration to be reloaded.

## Return Values

If the specified configuration exists, the return value is TRUE. Otherwise, the return value is FALSE.
