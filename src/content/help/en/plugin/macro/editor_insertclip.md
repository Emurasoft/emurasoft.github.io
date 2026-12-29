# Editor\_InsertClip

Inserts text at the specified position in the Clipboard history. You can use this inline function or explicitly send the [EE\_CLIP\_HISTORY](../message/ee_clip_history)
message.

```cpp
UINT Editor_InsertClip( HWND hwnd, LPCWSTR pszText, UINT iPos, UINT nFlags );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pszText`

Specifies the text to be inserted.

`iPos`

Specifies the position in the Clipboard history where the text is inserted. If the position does not exist, the text is added at the end.

`nFlags`

Specifies the format of the text to be inserted. If `iPos` is 0, the contents of the Clipboard are also replaced by the first entry of the Clipboard history. To prevent this, combine CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP.

| Value | Meaning |
| --- | --- |
| SEL\_TYPE\_CHAR | The Clipboard format is normal text. |
| SEL\_TYPE\_LINE | The Clipboard format is lines of text. |
| SEL\_TYPE\_BOX | The Clipboard format is vertical selection of text. |
| SEL\_TYPE\_CELL | The Clipboard format is cells of a CSV document. |

## Return Values

The return value is the position in the Clipboard history where the new text is inserted. If the message fails, the return value is -1.

## Examples

The following example adds the selected text to the end of the Clipboard history. The Clipboard itself does not change.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // nothing is selected
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	const UINT iPos = Editor_InsertClip( hwndView, buf.data(), (UINT)-1, SEL_TYPE_CHAR );   // -1: behind the last entry

	WCHAR sz[80];
	swprintf_s( sz, L"Added as entry %u.", iPos );
	Editor_SetStatusW( hwndView, sz );
}
```

## Version

Supported on EmEditor Version 9.00 or later.
