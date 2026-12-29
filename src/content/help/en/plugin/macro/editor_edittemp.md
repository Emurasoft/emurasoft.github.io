# Editor\_EditTemp

Creates temporary text as a new document. You can use this inline function or explicitly send the [EE\_EDIT\_TEMP](../message/ee_edit_temp)
message.

```cpp
UINT Editor_EditTemp( HWND hwnd, LPCWSTR pszTempText, LPCWSTR pszTitle, LPCWSTR pszIconPath, LPCWSTR pszConfig, UINT nEncoding, const POINT_PTR* pptInitialCaret = NULL, UINT nFlags = 0 );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pszTempText`

Specifies temporary text on memory that you want to open as a new document. NULL is not allowed. Specify an empty string (`L""`) to open an empty document.

`pszTitle`

Specifies the title of the new document. NULL is not allowed.

`pszIconPath`

Specifies the path and file name of the icon that you want to use as a new document. If there is no icon, specify an empty string (`L""`). NULL is not allowed.

`pszConfig`

Specifies the name of the configuration that the new document should use. If this is NULL or the configuration does not exist, the configuration for new files is used.

`nEncoding`

Specifies the encoding of the file. The encoding constants are listed in ["EmEditor Macro Reference: Encoding Constants".](../../macro/const/const_encoding) If this is 0, the encoding for new files is used.

`pptInitialCaret`

Specifies the initial cursor position.

`nFlags`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| TEMP\_INFO\_OPEN | Opens a temporary text. |
| TEMP\_INFO\_NO\_ID | Opens a temporary text without setting an ID. A document opened with this flag can be saved to a file when a user selects **Save As** on the **File** menu. The title and the icon are ignored. Supported on Version 25.4.3 or later. |

## Return Values

The return value is the ID of the new document, or 0 if it fails or TEMP\_INFO\_NO\_ID is specified.

## Examples

The following example opens a text of the plug-in in a new tab. When the user saves the document, EmEditor does not write a file. It sends the text to the plug-in with `EVENT_TEMP_SAVING`.

```cpp
static std::wstring s_strNote = L"Type a note here, and save it.";

void CMyFrame::OnCommand( HWND hwndView )
{
	// If the document is still open, show it.
	if( m_nTempID != 0 && Editor_ActivateTemp( hwndView, m_nTempID ) != 0 )  return;
	m_nTempID = Editor_EditTemp( hwndView, s_strNote.c_str(), L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_TEMP_SAVING ){
		TEMP_INFO* pInfo = (TEMP_INFO*)lParam;
		if( pInfo->nID == m_nTempID && !( pInfo->nFlags & TEMP_INFO_QUIT ) && pInfo->pszTempText != NULL ){
			s_strNote = pInfo->pszTempText;
			Editor_SetStatusW( hwndView, L"The note was saved." );
		}
	}
}
```

Add this line to the class:

```cpp
UINT m_nTempID = 0;
```

The ID belongs to one window, so it is a member of the class and not a static variable.

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 9.00 or later.
