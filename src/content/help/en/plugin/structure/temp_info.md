# TEMP\_INFO

Used by [EE\_EDIT\_TEMP](../message/ee_edit_temp) message and [EVENT\_TEMP\_SAVING event](../event/index).

```cpp
typedef struct _TEMP_INFO {
	size_t cbSize;
	LPCWSTR pszTempText;
	LPCWSTR pszTitle;
	LPCWSTR pszIconPath;
	LPCWSTR pszConfig;
	POINT_PTR ptInitialCaret;
	UINT nID;
	UINT nEncoding;
	UINT nFlags;
} TEMP_INFO;
```

## Members

`cbSize`

Size of this data structure, in bytes. Set this member to sizeof( TEMP\_INFO ) before sending the [EE\_EDIT\_TEMP](../message/ee_edit_temp) message.

`pszTempText`

Specifies temporary text on memory that you want to open as a new document. NULL is not allowed. Specify an empty string (`L""`) to open an empty document.

`pszTitle`

Specifies the title of the new document. NULL is not allowed.

`pszIconPath`

Specifies the path and file name of the icon to use for the new document. If there is no icon, specify an empty string (`L""`). NULL is not allowed.

`pszConfig`

Specifies the name of the configuration that the new document should use. If this is NULL or the configuration does not exist, the configuration for new files is used.

`ptInitialCaret`

Specifies the initial cursor position in logical coordinates. Set both members to INT\_MIN if you do not want to move the cursor.

`nID`

Specifies an ID when you want to activate, save, or close the temporary text. The ID must not be 0 in these cases.

`nEncoding`

Specifies the encoding of the file. If this is 0, the encoding for new files is used.

`nFlags`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| TEMP\_INFO\_OPEN | Opens a temporary text if nID is zero. Activates the existing temporary text if nID is not zero. |
| TEMP\_INFO\_CLOSE | Closes the temporary text specified by nID. |
| TEMP\_INFO\_SAVE | Saves the temporary text specified by nID if it is modified. |
| TEMP\_INFO\_NO\_ID | Opens a temporary text without setting an ID. A document opened with this flag can be saved to a file when a user selects **Save As** on the **File** menu. The title and the icon are ignored. Supported on Version 25.4.3 or later. |
| TEMP\_INFO\_ALLOW\_SAVE\_AS | Can be combined with TEMP\_INFO\_OPEN. The document keeps its ID, but **Save** and **Save As** on the **File** menu write a file instead of sending the text back. A saved document is no longer a temporary text. Supported on Version 26.5.1 or later. |

In the [EVENT\_TEMP\_SAVING](../event/index) event, this field is 0 when the text is saved, TEMP\_INFO\_CLOSED when the text is saved because it is being closed, or TEMP\_INFO\_QUIT when the temporary text specified by nID is closed. With TEMP\_INFO\_QUIT, `pszTempText` is NULL. The [EE\_EDIT\_TEMP](../message/ee_edit_temp) message ignores TEMP\_INFO\_QUIT.

## Version

Supported on Version 9.00 or later.
