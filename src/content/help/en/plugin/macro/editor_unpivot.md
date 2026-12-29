# Editor\_Unpivot

Converts columns into rows by flattening the CSV data. You can use this inline function or explicitly send the [EE\_UNPIVOT](../message/ee_unpivot) message.

The result replaces the text of the document. If headings are off, the first line is used as the heading. If a filter is active, the conversion is not done.

```cpp
HRESULT Editor_Unpivot( HWND hwnd, LPCWSTR pszSelect, LPCWSTR pszAttrLabel, LPCWSTR pszValueLabel, int nFooter );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pszSelect`

Specifies the string to select which columns to unpivot. Examples are "2-5", "3-", "1,3,5". This field cannot be empty. Column numbers are one-based. The heading of a column can also be specified.

`pszAttrLabel`

Specifies the heading label for the attribute column to be created. The label must be shorter than MAX\_TOTAL\_LABEL (80) characters.

`pszValueLabel`

Specifies the heading label for the value column to be created. The label must be shorter than MAX\_TOTAL\_LABEL (80) characters.

`nFooter`

Specifies the number of rows in the footer. The footer rows are not converted, and they are removed from the document.

## Return Values

The return value is a negative value if it fails.

In Version 26.5.3 and earlier, the return value is S\_OK if the parameters are valid, even if the conversion itself fails.

In Fast View mode, the return value is E\_NOTIMPL.

## Examples

The following example converts the columns 2 to 4 of a table to lines with the columns `Month` and `Count`.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Unpivot( hwndView, L"2-4", L"Month", L"Count", 0 );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 21.4 or later.
