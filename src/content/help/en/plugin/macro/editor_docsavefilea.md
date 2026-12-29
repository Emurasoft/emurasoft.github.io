# Editor\_DocSaveFileA

Saves the text of the specified document to a specified file. The file name is specified as an ANSI
string. You can use this inline function or explicitly send the
[EE\_SAVE\_FILEA](../message/ee_save_filea) message.

```cpp
BOOL Editor_DocSaveFileA( HWND hwnd, int iDoc, BOOL bReplace, LPSTR szFileName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iDoc`

Specifies the zero-based index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. If -1 is specified, the currently active document will be targeted.

`bReplace`

Specifies TRUE if the text will be saved under a specified name; the
file name EmEditor holds and the title shown on the EmEditor Window will be
changed. Specifies FALSE if a copy of the text is saved; the file name
EmEditor holds will not be changed.

`szFileName`

Specifies a full path file name in bytes. If this parameter is NULL, the user is prompted for a file name with the **Save As** dialog box.

## Return Values

If it is succeeded, the return value is nonzero. If it isn't succeeded, the
return value is zero.

## Version

Supported on EmEditor Professional Version 5.00 or later.
