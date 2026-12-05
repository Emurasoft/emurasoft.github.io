# Editor\_SetConfigA

Changes to a configuration specified by an ANSI string. You can use this inline function or explicitly send the [EE\_SET\_CONFIGA](../message/ee_set_configa) message.

```cpp
Editor_SetConfigA( HWND hwnd, LPCSTR szConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szConfigName`

Specifies a configuration by an ANSI string.

## Return Values

The return value is not used.
