# Functions to Export

| Function | Description |
| --- | --- |
| `void OnCommand( HWND hwndView )` | Called when the plug-in is run from a menu, a toolbar, a keyboard shortcut, or a macro ([`ExecutePlugin` method](../../macro/editor/editor_executeplugin)). |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | Queries the status of the plug-in. Return TRUE if the command is enabled, and set `*pbChecked` to TRUE if the command is to be shown as checked. |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | Called when a status is changed. `nEvent` is one or more of the [Events](../event/index), so test each event as a bit flag. `hwndView` is usually NULL for EVENT\_CLOSE. |
| `UINT GetMenuTextID()` | Retrieves a resource ID for the plug-in menu item text. If the return value is zero, EmEditor sends the [EP\_GET\_MENU\_TEXT](../plugin_message/ep_get_menu_text) message to retrieve the text. |
| `UINT GetStatusMessageID()` | Retrieves a resource ID for the status bar text combined with the toolbar tooltip text with \\n. If the return value is zero, EmEditor sends the [EP\_GET\_STATUS\_MESSAGE](../plugin_message/ep_get_status_message) message to retrieve the text. |
| `UINT GetBitmapID()` | Retrieves a bitmap resource ID for the plug-in displayed on a toolbar. EmEditor sends the [EP\_GET\_BITMAP](../plugin_message/ep_get_bitmap) message first, and calls this function only if the result is zero or the plug-in does not export PlugInProc. |
| `LRESULT PlugInProc( HWND hwnd, UINT nMsg, WPARAM wParam, LPARAM lParam )` | Receives the [Messages to Plug-ins](../plugin_message/index), which retrieve or set settings. |

Each function must be exported as `extern "C"` with the `__stdcall` calling convention. The sample plug-ins export them in this order in a DEF file. EmEditor finds the functions by name.

PlugInProc is optional. If OnEvents is missing, EmEditor does not load the plug-in. If any other function is missing, EmEditor loads the plug-in, but disables it the first time that the function is needed.

For details, see the [sample plug-ins on GitHub](https://github.com/Emurasoft).

For a small example without the framework, see [A Plug-in without the Framework (Tutorial)](../tutorial/no_framework).
