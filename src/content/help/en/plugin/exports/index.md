# Functions to Export

|     |     |
| --- | --- |
| `void OnCommand( HWND hwndView )` | The plug-in has been selected from a menu or a toolbar. |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | Queries the status of the plug-in, whether the command is enabled and whether the plug-in is a checked status. |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | When a status is changed, this function is called with the<br> [Events](../event/index) parameter. |
| `UINT GetMenuTextID()` | Retrieves a resource ID for the plug-in menu item text. If the return value is zero, EmEditor sends the [EP\_GET\_MENU\_TEXT](../plugin_message/ep_get_menu_text) message to retrieve the text. |
| `UINT GetStatusMessageID()` | Retrieves a resource ID for the status bar text combined with the tool bar tooltip text with \\n. If the return value is zero, EmEditor sends the [EP\_GET\_STATUS\_MESSAGE](../plugin_message/ep_get_status_message) message to retrieve the text. |
| `UINT GetBitmapID()` | Obtains a bitmap resource ID for the plug-in displayed on a toolbar. |
| `LRESULT PlugInProc( HWND hwnd, UINT nMsg, WPARAM wParam, LPARAM lParam )` | Uses [Messages to Plug-ins](../plugin_message/index) to retrieve or set settings. |

Each function must be exported as `extern "C"` with the `__stdcall` calling convention. The sample plug-ins export them in this order in a DEF file. EmEditor finds the functions by name. PlugInProc is optional. If any other function is missing, EmEditor disables the plug-in. For details see plug-in samples in the EmEditor website library.
