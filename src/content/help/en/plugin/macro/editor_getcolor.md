# Editor\_GetColor

Retrieves the text and background colors and style for the specified part. You can use this inline function or explicitly send the [EE\_GET\_COLOR](../message/ee_get_color) message.

```cpp
BOOL Editor_GetColor( HWND hwnd, BOOL bFind, UINT nIndex, COLORREF* pclrText, COLORREF* pclrBack, int* pnAttr );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`bFind`

Specifies TRUE if retrieving colors for Find, or FALSE if retrieving colors for one of other parts.

`nIndex`

Specifies the index to retrieve colors. If bFind is FALSE, the index must be less than MAX\_SMART\_COLOR. If bFind is TRUE, the index is 0 for the color of Find, or 1 or larger for the colors of the highlighted search strings.

`pclrText`

Specifies a pointer to retrieve the text color. It is an RGB value of the color or one of the following values.

| Value | Meaning |
| --- | --- |
| DEFAULT\_COLOR | The Windows system color is used. |
| TRANSPARENT\_COLOR | The color is transparent. |

`pclrBack`

Specifies a pointer to retrieve the background color. It is an RGB value of the color or one of the following values.

| Value | Meaning |
| --- | --- |
| DEFAULT\_COLOR | The Windows system color is used. |
| TRANSPARENT\_COLOR | The color is transparent. |

`pnAttr`

Specifies a pointer to retrieve the style. It is one of the following values.

| Value | Meaning |
| --- | --- |
| SMART\_COLOR\_FONT\_NORMAL | The font is normal. |
| SMART\_COLOR\_FONT\_UNDERLINE | The font is underlined. |
| SMART\_COLOR\_FONT\_BOLD | The font is bold. |
| SMART\_COLOR\_FONT\_ITALIC | The font is italic. |
| SMART\_COLOR\_FONT\_WIGGLY | The font is wiggly. |
| SMART\_COLOR\_FONT\_DOTTED | In case of lines, the specified lines are dotted. |
| SMART\_COLOR\_FONT\_THICK\_LINE | In case of lines, the specified lines are thick. |

## Return Values

The return value is TRUE if succeeded, or FALSE if failed.

## Examples

The following example displays the colors of normal text of the configuration.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLORREF clrText, clrBack;
	int nAttr;
	if( !Editor_GetColor( hwndView, FALSE, SMART_COLOR_NORMAL, &clrText, &clrBack, &nAttr ) )  return;
	if( clrText == DEFAULT_COLOR )  clrText = GetSysColor( COLOR_WINDOWTEXT );
	if( clrBack == DEFAULT_COLOR )  clrBack = GetSysColor( COLOR_WINDOW );
	WCHAR sz[80];
	swprintf_s( sz, L"Text: #%02X%02X%02X, Background: #%02X%02X%02X", GetRValue( clrText ), GetGValue( clrText ), GetBValue( clrText ), GetRValue( clrBack ), GetGValue( clrBack ), GetBValue( clrBack ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 14.4 or later.
