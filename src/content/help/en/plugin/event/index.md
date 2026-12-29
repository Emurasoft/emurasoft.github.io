# Events

For examples, see [Responding to Events (Tutorial)](../tutorial/events) and [Order of the Events (Tutorial)](../tutorial/event_order).

| Event | Description |
| --- | --- |
| EVENT\_CARET\_MOVED | The cursor position has been moved. |
| EVENT\_CHANGE | The text has been altered. |
| EVENT\_CHAR | A character has been inserted. The LOWORD (lParam) represents the inserted Unicode character code. This event also comes for Enter (10), but not for Backspace, Delete, or pasted text. |
| EVENT\_CLOSE | Called before the plug-in is unloaded while EmEditor keeps running, for example when the user removes or uninstalls the plug-in, or when the plug-ins are reloaded. A plug-in should release the resource and make the DLL file available to be removed. The first parameter hwnd of the [OnEvents function](../exports/index) is usually NULL, but it can be the view window handle. This event is not sent when EmEditor is closed, so save the data of the plug-in when EVENT\_CLOSE\_FRAME comes. |
| EVENT\_CLOSE\_FRAME | Called when an EmEditor frame window is being closed. With the [framework](../framework/index), it also comes when the plug-in is removed while EmEditor keeps running, and hwndView is then NULL. (Supported in EmEditor Version 5.00 or later) |
| EVENT\_CONFIG\_CHANGED | The properties of the current configuration have been changed. This event is also called when a new document is created, and when the user switches to a document that uses a different configuration. Opening a file or switching to a document with the same configuration does not normally call this event, so use EVENT\_FILE\_OPENED and EVENT\_DOC\_SEL\_CHANGED to detect them. |
| EVENT\_CREATE | Called immediately after starting EmEditor or the plug-in has been loaded. LOWORD(lParam) represents the command ID of the plug-in itself. |
| EVENT\_CREATE\_FRAME | Called when a new EmEditor frame window is created. This event is also called when the tab is enabled or disabled, and for each open frame window after the plug-ins are reloaded. LOWORD(lParam) represents the command ID of the plug-in itself. (Supported in EmEditor Version 5.00 or later) |
| EVENT\_CUSTOM\_BAR\_CLOSED | Called when a custom bar has been closed. EmEditor calls DestroyWindow() against the client window when the custom bar is closed. lParam represents a pointer to the [CUSTOM\_BAR\_CLOSE\_INFO structure](../structure/custom_bar_close_info). This event is sent to all plug-ins, and also for the custom bars of EmEditor itself, so compare the nID member with the ID of your custom bar. (Supported in EmEditor Version 6.00 or later) |
| EVENT\_CUSTOM\_BAR\_CLOSING | Called when a custom bar is being closed. lParam represents a pointer to the [CUSTOM\_BAR\_CLOSE\_INFO structure](../structure/custom_bar_close_info). This event is sent to all plug-ins, and also for the custom bars of EmEditor itself, so compare the nID member with the ID of your custom bar. (Supported in EmEditor Version 6.00 or later) |
| EVENT\_DOC\_CLOSE | Called when a document is about to close. lParam represents a handle (HEEDOC) to the closing document. (Supported in EmEditor Version 5.00 or later) |
| EVENT\_DOC\_SEL\_CHANGED | Called when an active document is changed. (Supported in EmEditor Version 5.00 or later) |
| EVENT\_DROPPED | A file has been dropped onto the EmEditor frame window. (Supported in EmEditor Version 8.00 or later) |
| EVENT\_FILE\_OPENED | A file has been opened. |
| EVENT\_HISTORY | Called each time the text has been altered. This event is not called for Replace All, and it is called at most once for each Undo or Redo. It is also not called for sorting, for deleting duplicate lines, and in Fast View mode. lParam represents a pointer to the [HISTORY\_INFO structure](../structure/history_info). (Supported in EmEditor Version 9.00 or later) |
| EVENT\_IDLE | Called when idle. (Supported in EmEditor Version 6.00 or later) |
| EVENT\_KILL\_FOCUS | The focus has been lost. |
| EVENT\_MODIFIED | The modified status has been changed. |
| EVENT\_SAVING | The document is about to be saved. lParam represents a handle (HEEDOC) to the document being saved, which may not be the active document. This event is not sent if a copy of the document is saved, or if the document is in Fast View mode. (Supported in EmEditor Version 8.00 or later) |
| EVENT\_SCROLL | A scroll bar position has been changed. |
| EVENT\_SEL\_CHANGED | The selection of the text has been changed. |
| EVENT\_SET\_FOCUS | The focus has been set. |
| EVENT\_TAB\_MOVED | Called when a tab has been moved. (Supported in EmEditor Version 5.00 or later) |
| EVENT\_TEMP\_SAVING | Called when a user is about to save a temporary document. The plug-in is responsible for saving the file. This event is also called when the temporary document is being closed; in this case, the nFlags member is TEMP\_INFO\_QUIT and there is no text to save. lParam represents a pointer to the [TEMP\_INFO structure](../structure/temp_info). This event is sent to all plug-ins, so compare the nID member with the ID of your temporary document. (Supported in EmEditor Version 9.00 or later) |
| EVENT\_TOOLBAR\_CLOSED | Called when a custom toolbar has been closed. Unlike the EVENT\_CUSTOM\_BAR\_CLOSED message, EmEditor does not destroy the client window. lParam represents a pointer to the [TOOLBAR\_INFO structure](../structure/toolbar_info). This event is sent only to the plug-in that opened the toolbar. (Supported in EmEditor Version 7.00 or later) |
| EVENT\_TOOLBAR\_SHOW | Called when a custom toolbar has been hidden or displayed (when the RBBS\_HIDDEN style is toggled). lParam represents a pointer to the [TOOLBAR\_INFO structure](../structure/toolbar_info). This event is sent to all plug-ins, so compare the nID member with the ID of your toolbar. (Supported in EmEditor Version 7.00 or later) |
| EVENT\_UI\_CHANGED | Called when the UI changed. lParam is one of the following values: UI\_CHANGED\_LANGUAGE (1), UI\_CHANGED\_TOOLBARS (2), or UI\_CHANGED\_DPI (3). Because UI\_CHANGED\_DPI equals UI\_CHANGED\_LANGUAGE \| UI\_CHANGED\_TOOLBARS, compare lParam with each value instead of testing bits. This event was named EVENT\_LANGUAGE before Version 13.00. |

These events are used as the nEvent parameter by the
[OnEvents](../exports/index) function. Several events can be combined in one call, so test each event as a bit flag, for example `if( nEvent & EVENT_CHANGE )`.

While a plug-in is handling an event, most events caused by its own actions are not sent. The exceptions include EVENT\_CHAR and the events of custom bars, custom toolbars, and temporary documents.

These constants are defined at the
header file (plugin.h).
