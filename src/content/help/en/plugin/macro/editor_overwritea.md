# Editor\_OverwriteA

Inserts an ANSI string at the current cursor position. This overwrites the
existing string. You can use this inline function or explicitly send the
[EE\_INSERT\_STRINGA](../message/ee_insert_stringa)
message.

As many characters after the cursor as the string has are overwritten, up to the end of the line. If text is selected, the selection is deleted first, and then the characters after it are overwritten. A vertical selection and multiple selections are only replaced.

```cpp
void Editor_OverwriteA( HWND hwnd, LPCSTR szString, bool bKeepDestReturnType = false );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szString`

Specifies the string to be inserted.

`bKeepDestReturnType`

Specifies that the destination return type (CR only, LF only or both CR and LF) should be kept. When this parameter is omitted, EmEditor keeps the return type specified in the szString parameter.

## Return Values

The return value is not used.

## Version

The bKeepDestReturnType flag is supported on EmEditor Version 7.00 or later.
