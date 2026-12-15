# Editor\_SetConfigA

Changes to a configuration specified by an ANSI string. You can use this inline function or explicitly send the [EE\_SET\_CONFIGA](../message/ee_set_configa) message.

```cpp
BOOL Editor_SetConfigA( HWND hwnd, LPSTR szConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szConfigName`

Specifies a configuration by an ANSI string.

## Return Values

If the specified configuration exists and is selected, the return value is TRUE. Otherwise, the return value is FALSE.

## Version

Supported on EmEditor Professional Version 4.00 or later.
