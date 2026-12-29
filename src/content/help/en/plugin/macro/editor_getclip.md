# Editor\_GetClip

Retrieves text at the specified position in the Clipboard history. You can use this inline function or explicitly send the [EE\_CLIP\_HISTORY](../message/ee_clip_history)
message.

```cpp
UINT Editor_GetClip( HWND hwnd, LPWSTR pszBuf, UINT cchBuf, UINT iPos, UINT* pnFlags );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pszBuf`

Specifies the buffer that receives the text

`cchBuf`

Specifies the size of the buffer in characters including the terminating NULL character. If this is 0, only the required size is returned, and `pszBuf` can be NULL. If the buffer is too small for an entry of the Clipboard history, the text is not copied.

`iPos`

Specifies the position in the Clipboard history. If (UINT)-1 is specified, the actual clipboard contents are retrieved rather than getting from the Clipboard history. If the Clipboard history is empty, the return value is -1.

`pnFlags`

Pointer to a variable that is filled with the actual Clipboard format. This pointer must not be NULL. The variable is also read as input, so initialize it before the call: specify 0, or CI\_FLAG\_HTML to retrieve the HTML format of the text in the Clipboard history.

| Value | Meaning |
| --- | --- |
| SEL\_TYPE\_CHAR | The Clipboard format is normal text. |
| SEL\_TYPE\_LINE | The Clipboard format is lines of text. |
| SEL\_TYPE\_BOX | The Clipboard format is vertical selection of text. |
| SEL\_TYPE\_CELL | The Clipboard format is cells of a CSV document. |

## Return Values

The return value is the size of the pszBuf buffer in characters needed to receive the text including the terminating NULL. If the message fails, the return value is -1.

## Examples

The following example writes all entries of the Clipboard history to the **Output** bar.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring strAll;
	for( UINT i = 0; ; i++ ){
		UINT nFlags = 0;
		const UINT nSize = Editor_GetClip( hwndView, NULL, 0, i, &nFlags );   // the size of the entry
		if( nSize == (UINT)-1 )  break;   // no more entries
		std::vector<WCHAR> buf( nSize );
		nFlags = 0;
		Editor_GetClip( hwndView, buf.data(), nSize, i, &nFlags );
		strAll += std::to_wstring( i ) + L": " + buf.data() + L"\r\n";
	}
	Editor_OutputString( hwndView, strAll.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

## Version

Supported on EmEditor Version 9.00 or later.
