# EE\_SAVE\_FILEA

Saves the text to a specified file. The file name is specified by an ANSI
string. You can send this message explicitly or use the
[Editor\_SaveFileA](../macro/editor_savefilea) inline function or the [Editor\_DocSaveFileA](../macro/editor_docsavefilea) inline function.

```cpp
EE_SAVE_FILEA
wParam = MAKEWPARAM( bReplace, (iDoc)+1 );
lParam = (LPARAM) (LPSTR) szFileName;
```

## Parameters

`iDoc`

Specifies the index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. A one-based index should be specified at the higher word of wParam. If 0 is specified at the higher word of wParam, the currently active document will
be targeted.

`bReplace`

Specifies TRUE if the text will be saved under a specified name. The file name EmEditor holds and the title shown on the EmEditor Window will be changed. Specifies FALSE if the copy of the text is saved, and the file name
EmEditor holds will not be changed.

`szFileName`

Specifies a full path file name in bytes. If this parameter is NULL, the user is prompted for a file name with the Save As dialog box.

## Return Values

If it is succeeded, the return value is nonzero. If it isn't succeeded, the
return value is zero.

## Version

Supported on EmEditor Professional Version 3.00 or later. However, the iDoc parameter is supported on Version 5.00 or later.
