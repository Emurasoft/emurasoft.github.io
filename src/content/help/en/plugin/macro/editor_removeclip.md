# Editor\_RemoveClip

Removes text at the specified position in the Clipboard history. You can use this inline function or explicitly send the [EE\_CLIP\_HISTORY](../message/ee_clip_history)
message.

```cpp
UINT Editor_RemoveClip( HWND hwnd, UINT iPos, UINT nFlags );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iPos`

Specifies the position in the Clipboard history.

`nFlags`

Specifies one of the following values. If `iPos` is 0, the contents of the Clipboard are also replaced by the first entry of the Clipboard history. To prevent this, combine CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP.

| Value | Meaning |
| --- | --- |
| SEL\_TYPE\_CHAR | Removes the entry from the Clipboard history. |
| SEL\_TYPE\_LINE | If the entry is lines of text, changes it to normal text. The entry is not removed. |
| SEL\_TYPE\_BOX | If the entry is a vertical selection of text, changes it to normal text. The entry is not removed. |

## Return Values

The return value is the position in the Clipboard history where the text is removed. If the message fails, the return value is -1.

## Examples

The following example deletes all entries of the Clipboard history. The Clipboard itself does not change.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	while( Editor_RemoveClip( hwndView, 0, SEL_TYPE_CHAR | CI_FLAG_NO_UPDATE_REAL_CLIP ) != (UINT)-1 ){
	}
	Editor_SetStatusW( hwndView, L"The Clipboard history is empty." );
}
```

## Version

Supported on EmEditor Version 9.00 or later.
