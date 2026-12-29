# Editor\_ExtractFrequent

Extracts frequently used strings into a new document. You can use this inline function or explicitly send the [EE\_EXTRACT\_FREQUENT](../message/ee_extract_frequent) message.

```cpp
LRESULT Editor_ExtractFrequent( HWND hwnd, UINT nType, UINT nNumOfLines, UINT iCsvFormat, UINT64 nFlags, LPCWSTR pszIgnore );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nType`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| FREQ\_TYPE\_LINES | Creates a list of frequent lines. |
| FREQ\_TYPE\_WORDS | Creates a list of frequent words. A word is a string surrounded by non-alphanumeric characters, which can be customized by the **Treat the following characters as alphanumeric** text box in the [**Edit** page](../../dlg/customize/edit/index) of the **Customize** dialog box. |
| FREQ\_TYPE\_CELLS | Creates a list of frequent cells. |
| FREQ\_TYPE\_IPV4 | Creates a list of frequent IPv4 addresses. |
| FREQ\_TYPE\_IPV6 | Creates a list of frequent IPv6 addresses. |
| FREQ\_TYPE\_URI | Creates a list of frequent URIs. Supported on Version 24.0 or later. |
| FREQ\_TYPE\_EMAIL | Creates a list of frequent email addresses. Supported on Version 24.0 or later. |

`nNumOfLines`

Specifies the maximum number of strings to be extracted. The actual output may exceed this number in order to include all multiple strings detected for the same frequency. If this is 0, the number last specified in the **Extract Frequent Strings** dialog box is used.

`iCsvFormat`

Specifies the one-based index of the CSV format to display as. If this is 0, the format last selected in the **Extract Frequent Strings** dialog box is used.

`nFlags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FIND\_CASE | Matches cases. |
| FLAG\_FIND\_OPEN\_DOC | Searches all open documents in the same frame window. |
| FLAG\_FIND\_SEL\_ONLY | Searches only in the selection. Ignored if combined with FLAG\_FIND\_OPEN\_DOC. |

`pszIgnore`

Specifies strings to be ignored while counting frequent strings. Multiple strings must be separated by a line-feed (\\n). This can be NULL.

## Return Values

The return value is negative if an error occurs.

Window Tabs must be enabled. Otherwise, the function fails.

## Examples

The following example lists the 10 words that appear most often in a new document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExtractFrequent( hwndView, FREQ_TYPE_WORDS, 10, 0, 0, L"" );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 21.9 or later.
