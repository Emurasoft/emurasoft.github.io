# EE\_INSERT\_STRINGW

Inserts a Unicode string into the current cursor position. You can send this
message explicitly or use the
[Editor\_InsertStringW inline function](../macro/editor_insertstringw), [Editor\_InsertW inline function](../macro/editor_insertw), or
[Editor\_OverwriteW](../macro/editor_overwritew) inline function.

```cpp
EE_INSERT_STRINGW
wParam = nInsertType;
lParam = (LPARAM) (LPCWSTR) szString;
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
| INSERT\_STRING\_BSTR | `szString` is a BSTR. Its length is taken from `SysStringLen`, so the string may contain null characters. Supported on Version 23.1 or later. |

`szString`

Specifies the string to be inserted.

## Return Values

The return value is S\_OK, even if the document is read-only and nothing is inserted. In Fast View mode, the return value is E\_NOTIMPL if editing is not enabled, or another error value if the string cannot be inserted. If INSERT\_STRING\_BSTR is specified and the string contains a null character while the document is not opened in a binary encoding, nothing is inserted and the return value is E\_NULL\_FOUND.

## Version

KEEP\_SOURCE\_RETURN\_TYPE and KEEP\_DEST\_RETURN\_TYPE flags are supported on EmEditor Version 7.00 or later.
