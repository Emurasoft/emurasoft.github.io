# EE\_SAVE\_FILEW

Saves the text to a specified file. The file name is specified by a Unicode string. You can send this message explicitly or use the
[Editor\_SaveFileW](../macro/editor_savefilew) inline function or the [Editor\_DocSaveFileW](../macro/editor_docsavefilew) inline function.

```cpp
EE_SAVE_FILEW
wParam = MAKEWPARAM( bReplace, (iDoc)+1 );
lParam = (LPARAM) (LPWSTR) szFileName;
```

## Parameters

`iDoc`

Specifies the index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. A one-based index should be specified at the higher word of wParam. If 0 is specified at the higher word of wParam, the currently active document will
be targeted.

`bReplace`

Specifies TRUE if the text will be saved under a specified name. The file name EmEditor holds and the title shown on the EmEditor Window will be
changed. Specifies FALSE if the copy of the text is saved, and the file name
EmEditor holds will not be changed.

`szFileName`

Specifies a full path file name. If this parameter is NULL, the user is prompted for a file name with the Save As dialog box.

## Return Values

If it is succeeded, the return value is nonzero. If it isn't succeeded, the
return value is zero.
