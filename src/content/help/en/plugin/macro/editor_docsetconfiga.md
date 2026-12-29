# Editor\_DocSetConfigA

Changes the specified document to a configuration specified by an ANSI string. You can use this inline function or explicitly send the [EE\_SET\_CONFIGA](../message/ee_set_configa) message.

```cpp
BOOL Editor_DocSetConfigA( HWND hwnd, int iDoc, LPSTR szConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iDoc`

Specifies the zero-based index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. If -1 is specified, the currently active document will be targeted.

`szConfigName`

Specifies a configuration by an ANSI string.

## Return Values

If the specified configuration exists and is selected, the return value is TRUE. Otherwise, the return value is FALSE.

## Version

Supported on EmEditor Professional Version 5.00 or later.
