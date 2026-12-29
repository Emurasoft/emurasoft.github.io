# EE\_INSERT\_STRINGA

Inserts an ANSI string into the current cursor position. You can send this
message explicitly or use the
[Editor\_InsertStringA](../macro/editor_insertstringa), [Editor\_InsertA](../macro/editor_inserta), or
[Editor\_OverwriteA](../macro/editor_overwritea) inline function.

```cpp
EE_INSERT_STRINGA
wParam = nInsertType;
lParam = (LPARAM) (LPCSTR) szString;
```

## Parameters

`nInsertType`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| OVERWRITE\_PER\_PROP | Inserts or Overwrites depending on the current Insert/Overwrite status. |
| OVERWRITE\_INSERT | Always inserts, and does not overwrite the existing string. |
| OVERWRITE\_OVERWRITE | Overwrites as many characters after the cursor as the string has, up to the end of the line. If text is selected, the selection is deleted first, and then the characters after it are overwritten. A vertical selection and multiple selections are only replaced. |
| KEEP\_SOURCE\_RETURN\_TYPE | Keep the return type (CR only, LF only or both CR and LF) specified in the szString parameter. |
| KEEP\_DEST\_RETURN\_TYPE | Keep the destination return type (CR only, LF only or both CR and LF). |

`szString`

Specifies the string to be inserted. The string is converted to Unicode using the ANSI code page for the encoding of the document. If the encoding is Unicode (including UTF-8), or in Fast View mode, the system ANSI code page is used.

## Return Values

The return value is S\_OK, even if the document is read-only and nothing is inserted. In Fast View mode, the return value is E\_NOTIMPL if editing is not enabled, or another error value if the string cannot be inserted.

## Version

KEEP\_SOURCE\_RETURN\_TYPE and KEEP\_DEST\_RETURN\_TYPE flags are supported on EmEditor Version 7.00 or later.
