# Editor\_InsertStringW

Inserts a Unicode string into the current cursor position. This may overwrite
the existing string depending on the current Properties. You can use this inline function or explicitly send the [EE\_INSERT\_STRINGW](../message/ee_insert_stringw) message.

```cpp
void Editor_InsertStringW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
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
