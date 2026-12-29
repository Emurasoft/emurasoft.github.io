# Editor\_GetPageSize

Retrieves a page size. You can use this inline function or explicitly send the
[EE\_GET\_PAGE\_SIZE](../message/ee_get_page_size)
message.

```cpp
void Editor_GetPageSize( HWND hwnd, SIZE_PTR* psizePage );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`psizePage`

Pointer to a [SIZE\_PTR structure](../structure/size_ptr) that will receive a page size. The page size is
a pair of a number of lines and a number of columns that can display a page in
the current EmEditor Window size.

## Return Values

The return value is not used.

## Examples

The following example displays the number of lines that fit in the window.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	SIZE_PTR size;
	Editor_GetPageSize( hwndView, &size );
	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines and %Id columns fit in the window.", size.cy, size.cx );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
