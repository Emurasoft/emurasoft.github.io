# Editor\_RegSetValue

Sets a value into the Registry or an INI file depending on the EmEditor settings. You can use this inline function or explicitly send the [EE\_REG\_SET\_VALUE](../message/ee_reg_set_value) message.

```cpp
LONG Editor_RegSetValue( HWND hwnd, DWORD dwKey, LPCWSTR pszConfig, LPCWSTR pszValue, DWORD dwType, const BYTE* lpData, DWORD cbData, DWORD dwFlags );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`dwKey`

Specifies one of the following values to specify a key. EEREG\_CONFIG, EEREG\_EMEDITORPLUGIN, and EEREG\_EMEDITORUSERS require the pszConfig parameter to specify the key.

| Value | Meaning |
| --- | --- |
| EEREG\_COMMON | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common or eeCommon.ini\\\[Common\] |
| EEREG\_REGIST | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist or eeCommon.ini\\\[Regist\] |
| EEREG\_LM\_COMMON | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common or eeLM.ini\\\[Common\] |
| EEREG\_LM\_REGIST | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist or eeLM.ini\\\[Regist\] |
| EEREG\_CONFIG | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(pszConfig) or eeConfig.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORPLUGIN | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(pszConfig) or eePlugins.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORUSERS | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(pszConfig) or eeUsers.ini\\\[(pszConfig)\] |

`pszConfig`

Specifies an additional string to specify the key when EEREG\_CONFIG, EEREG\_EMEDITORPLUGIN, or EEREG\_EMEDITORUSERS is selected.

`pszValue`

Specifies the name of the value to be set. If this parameter is NULL and the dwType parameter is REG\_SZ, the entire key pointed to by dwKey and pszConfig parameters, including all entries within the key, is deleted.

`dwType`

Specifies one of the following values to specify the type of data pointed to by the lpData parameter.

| Value | Meaning |
| --- | --- |
| REG\_BINARY | Binary data in any form. |
| REG\_DWORD | A 32-bit number. |
| REG\_QWORD | A 64-bit number. |
| REG\_SZ | A null-terminated Unicode string. |

`lpData`

The data to be stored. For the REG\_SZ type, the string must be null-terminated. If this parameter is NULL, the value specified by pszValue is removed. In this case, specify REG\_SZ for dwType and 0 for cbData, even if the value has another type.

`cbData`

The size of the information pointed to by the lpData parameter, in bytes. If the data is of type REG\_SZ, cbData must include the size of the terminating null character.

`dwFlags`

This parameter can be EE\_REG\_VARIABLE\_SIZE if the binary data is of a variable size. Otherwise, it must be zero.

## Return Values

If the function succeeds, the return value is ERROR\_SUCCESS.

If the function fails, the return value is a nonzero error code defined in Winerror.h.

## Examples

The following example saves a string in the settings of EmEditor. The framework function `GetModuleFile()` returns the name of the plug-in, which separates its settings from the settings of other plug-ins.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPlugin[MAX_PATH];
	if( !GetModuleFile( szPlugin ) )  return;
	LPCWSTR pszValue = L"Hello";
	Editor_RegSetValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Greeting", REG_SZ, (const BYTE*)pszValue, (DWORD)( wcslen( pszValue ) + 1 ) * sizeof( WCHAR ), 0 );

	WCHAR sz[80] = { 0 };
	DWORD cb = sizeof( sz );
	Editor_RegQueryValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Greeting", REG_SZ, (BYTE*)sz, &cb, 0 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 7.00 or later.
