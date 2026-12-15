# WriteProfileString Method (Editor Object)

Sets a string value into the Registry or an INI file
depending on the EmEditor settings.

### \[JavaScript\]

```javascript
editor.WriteProfileString( nKey, strConfig, strEntry, strData [ , nType ] );
```

### \[VBScript\]

```vbscript
editor.WriteProfileString nKey, strConfig, strEntry, strData [ , nType ]
```

## Parameters

`nKey`

Specifies one of the following values to specify a key. eeRegConfig,
eeRegEmEditorPlugins, and eeRegEmEditorUsers require the `strConfig` parameter to specify the key.

|     |     |
| --- | --- |
| eeRegCommon | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common or eeCommon.ini\\\[Common\] |
| eeRegRegist | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist or eeCommon.ini\\\[Regist\] |
| eeRegLMCommon | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common or eeLM.ini\\\[Common\] |
| eeRegLMRegist | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist or eeLM.ini\\\[Regist\] |
| eeRegConfig | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(pszConfig) or eeConfig.ini\\\[(pszConfig)\] |
| eeRegEmEditorPlugins | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(pszConfig) or eePlugins.ini\\\[(pszConfig)\] |
| eeRegEmEditorUsers | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(pszConfig) or eeUsers.ini\\\[(pszConfig)\] |

`strConfig`

Specifies an additional string to specify the key when eeRegConfig, eeRegEmEditorPlugins, or eeRegEmEditorUsers is selected.

`strEntry`

Specifies the name of the value to be retrieved.

`strData`

Specifies the data to be stored.

`nType`

Specifies the data type. This can be zero of the following value. If this is zero or omitted, a normal string type is specified. If any other value is specified, an error occurs.

|     |     |
| --- | --- |
| eeRegQWord | The data is a 64-bit integer represented by a string. The integer is assumed as a hexadecimal integer if the string starts with "0x", otherwise it is assumed as a decimal integer. |

## Examples

This example explains how to write a 64-bit integer value.

### \[JavaScript\]

```javascript
nLow = 0x02000183;
nHigh = 0x00000004;
s64 = "0x" + nHigh.toString(16) + ("00000000" + nLow.toString(16)).slice(-8);
editor.WriteProfileString( eeRegCommon, "", "FindFlag", s64, eeRegQWord );
```

## Version

Supported on EmEditor Professional Version 8.00 or later.
