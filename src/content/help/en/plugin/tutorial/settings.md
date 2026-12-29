# Saving Settings (Tutorial)

The framework has functions that save the settings of your plug-in together with the settings of EmEditor. {{win}}

## Save Numbers and Strings

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int nCount = GetProfileInt( L"Count", 0 );
	nCount++;
	WriteProfileInt( L"Count", nCount );

	WCHAR szName[100];
	GetProfileString( L"Name", szName, _countof( szName ), L"World" );

	WCHAR sz[200];
	swprintf_s( sz, L"Hello %s! (%d)", szName, nCount );
	Editor_InsertW( hwndView, sz );
}
```

The last parameter is the default value. It is used until the plug-in saves a value.

EmEditor saves the settings in the registry, or in the file `eePlugins.ini` if it uses [INI files](../../features/portable). The name of the DLL separates your settings from the settings of other plug-ins. If you rename the DLL, the old settings are not found.

## Save a Structure

```cpp
struct CSettings {
	DWORD nVersion;
	int nWidth;
	BOOL bShow;
};

void CMyFrame::OnCommand( HWND hwndView )
{
	CSettings s = { 1, 200, TRUE };   // the default values
	CSettings saved;
	if( GetProfileBinary( L"Settings", (LPBYTE)&saved, sizeof( saved ) ) == sizeof( saved ) && saved.nVersion == s.nVersion ){
		s = saved;
	}
	s.nWidth += 10;
	WriteProfileBinary( L"Settings", (LPBYTE)&s, sizeof( s ), false );

	WCHAR sz[80];
	swprintf_s( sz, L"%d ", s.nWidth );
	Editor_InsertW( hwndView, sz );
}
```

Put a version number first, and check the size. Then a new version of the plug-in does not read old data by mistake.

## Delete Settings

`EraseEntry( L"Name" )` deletes one value, and `EraseProfile()` deletes all settings of the plug-in.

## If the Settings Are Not Saved

Check the definition of `VERIFY` in your header file. The functions that write settings use it. In a release build, `#define VERIFY(f) _ASSERTE(f)` removes the call. [Your First Plug-in (Tutorial)](first_plugin) has the correct definition.

## See Also

- [Dialog Box for the Properties (Tutorial)](dialog)
- [Editor\_RegSetValue](../macro/editor_regsetvalue)
- [Framework Functions](../framework/index)
- [Settings of EmEditor (Tutorial)](editor_settings)
- [EP\_SYNC\_NOW](../plugin_message/ep_sync_now)
