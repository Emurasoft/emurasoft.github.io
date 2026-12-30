# TOOLBAR\_INFO

Used by [Editor\_ToolbarOpen inline function](../macro/editor_toolbaropen) ( [EE\_TOOLBAR\_OPEN message](../message/ee_toolbar_open)) and events related to custom toolbars.

```cpp
typedef struct _TOOLBAR_INFO {
	size_t cbSize;
	HWND hwndRebar;
	HWND hwndClient;
	LPCWSTR pszTitle;
	UINT nMask;
	UINT nID;
	UINT nFlags;
	UINT fStyle;
	UINT cxMinChild;
	UINT cyMinChild;
	UINT cx;
	UINT cxIdeal;
	UINT nBand;
	WORD wPlugInCmdID;
} TOOLBAR_INFO;
```

## Members

`cbSize`

Size of this data structure, in bytes. Set this member to sizeof( TOOLBAR\_INFO ) before sending the [EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) message.

`hwndRebar`

EmEditor stores the handle to the rebar window when the toolbar is created inside the EE\_TOOLBAR\_OPEN message handler.

`hwndClient`

Specifies the handle to the client toolbar window.

`pszTitle`

Specifies a title string for the toolbar.

`nMask`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| TIM\_REBAR | hwndRebar parameter is valid. |
| TIM\_CLIENT | hwndClient parameter is valid. |
| TIM\_TITLE | pszTitle parameter is valid. |
| TIM\_ID | nID parameter is valid. |
| TIM\_FLAGS | nFlags parameter is valid. |
| TIM\_STYLE | fStyle parameter is valid. |
| TIM\_MINCHILD | cxMinChild and cyMinChild parameters are valid. |
| TIM\_CX | cx parameter is valid. |
| TIM\_CXIDEAL | cxIdeal parameter is valid. |
| TIM\_BAND | nBand parameter is valid. |
| TIM\_PLUG\_IN\_CMD\_ID | wPlugInCmdID parameter is valid. |

`nID`

EmEditor sets this field to the ID of the new toolbar when the toolbar is opened. In the events, this field is the ID of the toolbar.

`nFlags`

Not used by the [EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) message. In the EVENT\_TOOLBAR\_CLOSED event, this field contains the reason that the toolbar is closed.

| Value | Meaning |
| --- | --- |
| 0 | The toolbar is closed by a user. |
| CLOSED\_FRAME\_WINDOW | The frame window is being closed. |

`fStyle`

Flags that specify the band style. Include RBBS\_HIDDEN to hide the toolbar. This parameter is identical to the fStyle parameter of the REBARBANDINFO structure.

`cxMinChild`

Minimum width of the child window, in pixels. This parameter is identical to the cxMinChild parameter of the REBARBANDINFO structure.

`cyMinChild`

Minimum height of the child window, in pixels. This parameter is identical to the cyMinChild parameter of the REBARBANDINFO structure.

`cx`

Length of the band, in pixels. This parameter is identical to the cx parameter of the REBARBANDINFO structure.

`cxIdeal`

Ideal width of the band, in pixels. This parameter is identical to the cxIdeal parameter of the REBARBANDINFO structure.

`nBand`

Zero-based index of the location where the band will be inserted. If you set this parameter to -1, the rebar control will add the new band at the last location. In Version 26.5.3 and earlier, an index equal to or larger than the number of bands inserts the band before the last one.

`wPlugInCmdID`

The command ID of the plug-in.

## Version

Supported on Version 7.00 or later.
