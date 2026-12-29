# EP\_DISABLE\_AUTO\_COMPLETE

Queries whether the auto complete for brackets/quotation marks feature should be disabled. This feature is defined by the **Auto-complete brackets/quotation marks** check box in the
[**Highlight (2)** page](../../dlg/properties/highlight2/index) of configuration properties.

```
EP_DISABLE_AUTO_COMPLETE
hwnd = hwndView;
wParam = 0;
lParam = 0;
```

## Parameters

`hwndView`

The window handle to the EmEditor view.

## Return Values

You must return TRUE if the auto complete feature should be disabled, or FALSE if the
auto complete feature is allowed.

If you use the [framework](../framework/index), it calls the function `DisableAutoComplete` of your class when this message comes.

## Examples

The following example turns off the automatic brackets and quotation marks in files with the extension `txt`.

```cpp
BOOL CMyFrame::DisableAutoComplete( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	Editor_Info( hwndView, EI_GET_FILE_NAMEW, (LPARAM)szPath );
	const size_t cch = wcslen( szPath );
	return cch > 4 && _wcsicmp( szPath + cch - 4, L".txt" ) == 0;
}
```

## Version

Supported on Version 9.00 or later.
