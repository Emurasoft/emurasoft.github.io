# WriteProfileInt Method (Editor Object)

Sets an integer value into the Registry or an INI file depending on the EmEditor
settings.

### \[JavaScript\]

```javascript
editor.WriteProfileInt( nKey, strConfig, strEntry, nData );
```

### \[VBScript\]

```vbscript
editor.WriteProfileInt nKey, strConfig, strEntry, nData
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
| eeRegConfig | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(strConfig) or eeConfig.ini\\\[(strConfig)\] |
| eeRegEmEditorPlugins | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(strConfig) or eePlugins.ini\\\[(strConfig)\] |
| eeRegEmEditorUsers | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(strConfig) or eeUsers.ini\\\[(strConfig)\] |

`strConfig`

Specifies an additional string to specify the key when eeRegConfig, eeRegEmEditorPlugins, or eeRegEmEditorUsers is selected.

`strEntry`

Specifies the name of the value to be written.

`nData`

Specifies the data to be stored.

## Examples

### \[JavaScript\]

The following example counts how many times the macro has run.

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
editor.WriteProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", n + 1 );
```

## Version

Supported on EmEditor Professional Version 8.00 or later.
