# REG\_QUERY\_VALUE\_INFO

Used by [EE\_REG\_QUERY\_VALUE message](../message/ee_reg_query_value).

```cpp
typedef struct _REG_QUERY_VALUE_INFO {
	size_t cbSize;
	DWORD dwKey;
	LPCWSTR pszConfig;
	LPCWSTR pszValue;
	DWORD dwType;
	BYTE* lpData;
	DWORD* lpcbData;
	DWORD dwFlags;
} REG_QUERY_VALUE_INFO;
```

## Members

`cbSize`

Size of this data structure, in bytes. Set this member to sizeof( REG\_QUERY\_VALUE\_INFO ).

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

Specifies the name of the value to be retrieved.

`dwType`

Specifies one of the following values to specify the type of data pointed to by the lpData parameter.

| Value | Meaning |
| --- | --- |
| REG\_BINARY | Binary data in any form. |
| REG\_DWORD | A 32-bit number. |
| REG\_QWORD | A 64-bit number. |
| REG\_SZ | A null-terminated Unicode string. |

`lpData`

A pointer to a buffer that receives the value's data. This parameter can be NULL only if the data is of type REG\_BINARY and was saved with EE\_REG\_VARIABLE\_SIZE. The variable of lpcbData then receives the size of the data.

`lpcbData`

A pointer to a variable that specifies the size of the buffer pointed to by the lpData parameter, in bytes. When the settings are in the Registry, this variable then contains the size of the data copied to lpData. When the settings are in an INI file, the variable is not changed, and for REG\_BINARY it must be exactly the size of the saved data. For REG\_SZ in an INI file, text that does not fit in the buffer is truncated, and the return value is still ERROR\_SUCCESS.

`dwFlags`

Specifies 0 or the following value.

| Value | Meaning |
| --- | --- |
| REG\_QUERY\_DEFAULT | Retrieves the default value instead of the current value. This is supported only when `dwKey` is EEREG\_COMMON and `dwType` is REG\_DWORD. Supported on Version 25.1.3 or later. |

## Version

Supported on Version 7.00 or later.
