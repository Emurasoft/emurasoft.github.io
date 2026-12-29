# Editor\_AutoFill

Performs the AutoFill or Flash Fill action on the CSV document. You can use this inline function or explicitly send the [EE\_AUTOFILL](../message/ee_autofill)
message.

```cpp
HRESULT Editor_AutoFill( HWND hwnd, AUTOFILL_INFO* pInfo );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pInfo`

Pointer to the [AUTOFILL\_INFO](../structure/autofill_info) structure.

## Return Values

The return value can be a combination of the following values if the message succeeds. The return value of 0 means the message couldn't detect the pattern to complete the AutoFill or Flash Fill action. A negative value means the message failed. The document must be in CSV cell selection mode. Otherwise, the return value is E\_FAIL. If `pInfo` is NULL or its `cbSize` member is not valid, the return value is E\_INVALIDARG. In Fast View mode, the return value is E\_NOTIMPL.

| Value | Meaning |
| --- | --- |
| S\_FILL\_COPY | Copies the values from the source range to the target range, repeating if necessary. |
| S\_FILL\_SERIES | Extends the values in the source range into the target range as a series. |
| S\_FILL\_FLASH | Performs the Flash Fill action, i.e. extends the values from the source range into the target range based on the detected pattern. This flag is valid only for the vertical direction. |

## Examples

The following example fills the first column of the lines 2 to 6 of a CSV document with a series that begins at the first cell. The document must be in the cell selection mode.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Info( hwndView, EI_SET_CELL_MODE, TRUE );
	AUTOFILL_INFO ai = { 0 };
	ai.cbSize = sizeof( ai );
	ai.ptSrcCellStart = { 0, 0 };
	ai.ptSrcCellEnd = { 0, 0 };
	ai.ptDestCellStart = { 0, 1 };
	ai.ptDestCellEnd = { 0, 5 };
	ai.dwFlags = FLAG_FILL_SERIES;
	ai.nIncrement = 1;
	Editor_AutoFill( hwndView, &ai );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 17.5 or later.
