# Editor\_DocGetConfigA

Retrieves the selected configuration name for the specified document as an ANSI string. You can use this inline function or explicitly send the [EE\_GET\_CONFIGA](../message/ee_get_configa) message.

```cpp
void Editor_DocGetConfigA( HWND hwnd, int iDoc, LPSTR szConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iDoc`

Specifies the zero-based index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. If -1 is specified, the currently active document will be targeted.

`szConfigName`

Specifies a buffer that will receive the configuration name. The buffer
size must be at least MAX\_CONFIG\_NAME bytes.

## Return Values

The return value is not used.

## Version

Supported on EmEditor Professional Version 5.00 or later.
