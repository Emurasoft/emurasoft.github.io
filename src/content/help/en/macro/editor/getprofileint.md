# GetProfileInt Method (Editor Object)

Retrieves the integer value for the specified entry from the Registry or an INI file depending on the EmEditor
settings.

### \[JavaScript\]

```javascript
n = editor.GetProfileInt( nKey, strConfig, strEntry, nDefault );
```

### \[VBScript\]

```vbscript
n = editor.GetProfileInt( nKey, strConfig, strEntry, nDefault )
```

## Parameters

`nKey`

Specifies one of the following values to specify a key. eeRegConfig, eeRegEmEditorPlugins, and eeRegEmEditorUsers require the `strConfig` parameter to specify the key.

|     |     |
| --- | --- |
| eeRegCommon | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common or eeCommon.ini\\\[Common\] |
| eeRegRegist | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist or eeCommon.ini\\\[Regist\] |
| eeRegLMCommon | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common or eeLM.ini\\\[Common\] |
| eeRegLMRegist | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist or eeLM.ini\\\[Regist\] |
| eeRegConfig | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(strConfig) or eeConfig.ini\\\[(strConfig)\] |
| eeRegEmEditorPlugins | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(strConfig) or eePlugins.ini\\\[(strConfig)\] |
| eeRegEmEditorUsers | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(strConfig) or eeUsers.ini\\\[(strConfig)\] |

`strConfig`

Specifies an additional string to specify the key when eeRegConfig, eeRegEmEditorPlugins, or eeRegEmEditorUsers is selected.

`strEntry`

Specifies the name of the value to be retrieved.

`nDefault`

Specifies the default value in case the value is not found or
cannot be retrieved. Specify `eeQueryDefault` to retrieve the default value of EmEditor for this entry. If EmEditor does not have the entry, an error occurs.

## Examples

### \[JavaScript\]

The following example displays the number that a macro saved with the WriteProfileInt method.

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
alert( n );
```

## Version

Supported on EmEditor Professional Version 8.00 or later.
