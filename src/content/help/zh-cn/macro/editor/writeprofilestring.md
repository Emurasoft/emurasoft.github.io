# WriteProfileString 方法 (Editor 对象)

按 EmEditor 设定，设置一个字符串值到注册表或一个 INI 文件中。

### \[JavaScript\]

```javascript
editor.WriteProfileString( nKey, strConfig, strEntry, strData [ , nType ] );
```

### \[VBScript\]

```vbscript
editor.WriteProfileString nKey, strConfig, strEntry, strData [ , nType ]
```

## 参数

`nKey`

用下列值之一来指定一个注册表项。eeRegConfig、eeRegEmEditorPlugins 和 eeRegEmEditorUsers 需要 `strConfig` 参数来指定项。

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

用额外的字符串来指定注册表项当 eeRegConfig，eeRegEmEditorPlugins，或 eeRegEmEditorUsers 被选取时。

`strEntry`

指定要写入的值的名称。

`strData`

指定要存储的数据。

`nType`

指定数据类型。可以是零或下列值。如果该值是零或被省略，则指定普通字符串类型。如果指定其他值，则会发生错误。

|     |     |
| --- | --- |
| eeRegQWord | 数据是用字符串表示的 64 位整数。如果字符串以 "0x" 开头，则该整数被视为十六进制整数，否则被视为十进制整数。 |

## 示例

此示例说明如何写入 64 位整数值。

### \[JavaScript\]

```javascript
nLow = 0x02000183;
nHigh = 0x00000004;
s64 = "0x" + nHigh.toString(16) + ("00000000" + nLow.toString(16)).slice(-8);
editor.WriteProfileString( eeRegCommon, "", "FindFlag", s64, eeRegQWord );
```

## 版本

支持 EmEditor 8.00 或之后的版本。
