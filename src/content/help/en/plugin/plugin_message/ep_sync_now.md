# EP\_SYNC\_NOW

Instructs the plug-in to sync now if the sync feature is supported.

EmEditor sends this message only if the user selects **Include supported plug-ins** on the [**Sync** page](../../dlg/customize/sync/index) of Customize. SYNC\_FLAG\_SEND comes when the user clicks **Send Now**, and when Windows goes to sleep. SYNC\_FLAG\_RECEIVE comes at the interval that the user sets, when Windows wakes up, and when the user clicks **Receive Now**. EmEditor does not send the message when a setting of the plug-in changes or when EmEditor closes. If the other computers must get a change at once, also write the file when the user changes the setting.

```
EP_SYNC_NOW
hwnd = hwndView;
wParam = nFlags;
lParam = 0;
```

## Parameters

`hwndView`

The window handle to the active EmEditor view.

`nFlags`

This flag can include a combination of the following values. SYNC\_FLAG\_SEND and SYNC\_FLAG\_RECEIVE cannot be specified at the same time.

| Value | Meaning |
| --- | --- |
| SYNC\_FLAG\_SEND | The plug-in should send the settings. |
| SYNC\_FLAG\_RECEIVE | The plug-in should receive the settings. |
| SYNC\_FLAG\_FORCE | With SYNC\_FLAG\_RECEIVE, the plug-in should receive the settings even if the settings file timestamp is old. With SYNC\_FLAG\_SEND, the plug-in should send the settings even if the settings in the sync folder are newer. |
| SYNC\_FLAG\_REFRESH\_UI | The plug-in should update UI after receiving the settings. |

## Return Values

The return value is ignored.

If you use the [framework](../framework/index), it calls the function `SyncNow` of your class when this message comes.

## Examples

The following example shares the setting `Interval` with other computers. It writes the setting to a file of its own in the sync folder, and reads it from there. [EI\_GET\_SYNC](../message/ee_info) returns the folder, and the directions that the user allows. For the class, add the line `LRESULT SyncNow( HWND hwnd, UINT nFlags );`.

```cpp
LRESULT CMyFrame::SyncNow( HWND hwnd, UINT nFlags )
{
	WCHAR szFolder[MAX_PATH] = { 0 };
	const LRESULT nSync = Editor_Info( hwnd, EI_GET_SYNC, (LPARAM)szFolder );   // the sync folder, and the directions that the user allows
	if( nSync == 0 )  return 0;
	const std::wstring strFile = std::wstring( szFolder ) + L"\\MyPlugin.ini";

	if( ( nFlags & SYNC_FLAG_RECEIVE ) && ( nSync & SYNC_SETTINGS_RECEIVE ) ){
		WriteProfileInt( L"Interval", GetPrivateProfileIntW( L"MyPlugin", L"Interval", 10, strFile.c_str() ) );
	}
	if( ( nFlags & SYNC_FLAG_SEND ) && ( nSync & SYNC_SETTINGS_SEND ) ){
		const std::wstring str = std::to_wstring( GetProfileInt( L"Interval", 10 ) );
		WritePrivateProfileStringW( L"MyPlugin", L"Interval", str.c_str(), strFile.c_str() );
	}
	return 0;
}
```

## Version

Supported on Version 20.9 or later.
