# Framework Functions

The header file `etlframe.h` of the [plug-in library](https://github.com/Emurasoft/emeditor-plugin-library) contains the class template `CETLFrame` and some functions. Your class is derived from `CETLFrame`. {{win}}

## Before You Include the Header

| Name | Meaning |
| --- | --- |
| `ETL_FRAME_CLASS_NAME` | The name of your class. You must define it. |
| `VERIFY(f)` | Must evaluate `f` also in a release build. You must define it. |
| `EE_EXTERN_ONLY` | Define it if you include the header in more than one `.cpp` file, in all files except one. |

Write `_ETL_IMPLEMENT` in one `.cpp` file. It creates the functions that create and delete the objects of your class.

## Functions That Your Class Must Have

| Function | When it is called |
| --- | --- |
| `void OnCommand( HWND hwndView )` | The user runs the plug-in. |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | One or more [events](../event/index) happened. EVENT\_CREATE and EVENT\_CLOSE do not come here. Use EVENT\_CREATE\_FRAME and EVENT\_CLOSE\_FRAME. |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | EmEditor draws the menu or the toolbar. |
| `BOOL QueryProperties( HWND hDlg )` | [EP\_QUERY\_PROPERTIES](../plugin_message/ep_query_properties): return TRUE if there is a dialog box for the settings. |
| `BOOL SetProperties( HWND hDlg )` | [EP\_SET\_PROPERTIES](../plugin_message/ep_set_properties): show the dialog box. |
| `BOOL QueryUninstall( HWND hDlg )` | [EP\_QUERY\_UNINSTALL](../plugin_message/ep_query_uninstall) |
| `BOOL SetUninstall( HWND hDlg, LPWSTR pszCommand, LPWSTR pszParam )` | [EP\_SET\_UNINSTALL](../plugin_message/ep_set_uninstall) |
| `BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg )` | [EP\_PRE\_TRANSLATE\_MSG](../plugin_message/ep_pre_translate_msg): return TRUE if you handled the key. |
| `BOOL UseDroppedFiles( HWND hwndView )` | [EP\_USE\_DROPPED\_FILES](../plugin_message/ep_use_dropped_files) |
| `BOOL DisableAutoComplete( HWND hwndView )` | [EP\_DISABLE\_AUTO\_COMPLETE](../plugin_message/ep_disable_auto_complete) |
| `LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )` | [EP\_USER\_MSG](../plugin_message/ep_user_msg) |

Your class can also have the function `LRESULT SyncNow( HWND hwnd, UINT nFlags )`. EmEditor calls it with [EP\_SYNC\_NOW](../plugin_message/ep_sync_now). If the class does not have it, the framework returns 0.

The class must also have the constants of [CETLFrame Member Variables](../member_variables/index).

## Members of CETLFrame

| Member | Description |
| --- | --- |
| `HWND m_hWnd` | The handle of the EmEditor window (the frame) that the object belongs to. |
| `int GetProfileInt( LPCWSTR lpszEntry, int nDefault )` | Reads a number from the settings of the plug-in. |
| `void GetProfileString( LPCWSTR lpszEntry, LPWSTR lpszBuf, DWORD cchBufSize, LPCWSTR lpszDefault )` | Reads a string. |
| `DWORD GetProfileBinary( LPCWSTR lpszEntry, LPBYTE lpBuf, DWORD cbBufSize )` | Reads data, for example a structure. Returns the number of bytes, or 0. |
| `void WriteProfileInt( LPCWSTR lpszEntry, int nValue )` | Saves a number. |
| `void WriteProfileString( LPCWSTR lpszEntry, LPCWSTR lpszValue )` | Saves a string. |
| `void WriteProfileBinary( LPCWSTR lpszEntry, const LPBYTE lpBuf, DWORD cbBufSize, bool bVariableSize )` | Saves data. `bVariableSize` is true if the size can change. |
| `void EraseEntry( LPCWSTR lpszEntry )` | Deletes one value. |
| `void EraseProfile()` | Deletes all settings of the plug-in. |

## Functions

| Function | Description |
| --- | --- |
| `CETLFrameX* GetFrame( HWND hwnd )` | Returns the object for a view, a frame, a bar, or a dialog box. Returns NULL if there is none. `GetFrameFromView` and `GetFrameFromDlg` do the same. |
| `CETLFrameX* GetFrameFromFrame( HWND hwndFrame )` | Returns the object for the handle of a frame. |
| `HINSTANCE EEGetInstanceHandle()` | Returns the instance handle of the plug-in. |
| `HINSTANCE EEGetLocaleInstanceHandle()` | Returns the instance handle of the DLL with the texts. It depends on `_USE_LOC_DLL`. |
| `WORD EEGetCmdID()` | Returns the command ID of the plug-in. |
| `BOOL GetModuleFile( LPWSTR szFileName )` | Returns the file name of the plug-in without the folder and the extension. The buffer must have MAX\_PATH characters. |
| `void GetModuleFilePath( LPCWSTR szFile, LPWSTR szPath )` | Returns the full path of the file `szFile` in the folder of the plug-in. The buffer must have MAX\_PATH characters. |

`GetFrame` returns a pointer to the base class. Convert it with `static_cast<CMyFrame*>( GetFrame( hwnd ) )`.

## See Also

- [Your First Plug-in (Tutorial)](../tutorial/first_plugin)
- [Saving Settings (Tutorial)](../tutorial/settings)
- [Plug-ins and Several Windows (Tutorial)](../tutorial/windows)
- [A Plug-in without the Framework (Tutorial)](../tutorial/no_framework)
