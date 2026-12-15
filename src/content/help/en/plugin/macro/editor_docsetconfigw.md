# Editor\_DocSetConfigW

Changes the specified document to a configuration specified by a Unicode string. You can use this inline function or explicitly send the [EE\_SET\_CONFIGW](../message/ee_set_configw) message.

```cpp
BOOL Editor_DocSetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iDoc`

Specifies the index of the target document. If -1 is specified, the currently active document will be targeted.

`szConfigName`

Specifies a configuration by a Unicode string.

## Return Values

If the specified configuration exists and is selected, the return value is TRUE. Otherwise, the return value is FALSE.

## Version

Supported on EmEditor Professional Version 5.00 or later.
