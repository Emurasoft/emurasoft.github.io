# Editor\_OverwriteW

Inserts a Unicode string at the current cursor position. This overwrites the
existing string. You can use this inline function or explicitly send the
[EE\_INSERT\_STRINGW](../message/ee_insert_stringw)
message.

As many characters after the cursor as the string has are overwritten, up to the end of the line. If text is selected, the selection is deleted first, and then the characters after it are overwritten. A vertical selection and multiple selections are only replaced.

```cpp
void Editor_OverwriteW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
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

## Examples

The following example overwrites the characters at the cursor position with `[x]`.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OverwriteW( hwndView, L"[x]" );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

The bKeepDestReturnType flag is supported on EmEditor Version 7.00 or later.
