# GetProfileString 方法 (Editor 对象)

按 EmEidtor 的设定，从注册表或一个 INI 文件上检索指定项目的字符串值。

## 

### \[JavaScript\]

```javascript
str = editor.GetProfileString( nKey, strConfig, strEntry, strDefault );
```

### \[VBScript\]

```vbscript
str = editor.GetProfileString( nKey, strConfig, strEntry, strDefault )
```

## 参数

_nKey_

用下列值之一来指定一个键值。eeRegConfig
和 eeRegEmEditorPlugin 需要 _pszConfig_ 参数来指定键值。

|     |     |
| --- | --- |
| eeRegCommon | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common or eeCommon.ini\\\[Common\] |
| eeRegRegist | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist or eeCommon.ini\\\[Regist\] |
| eeRegLMCommon | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common or eeLM.ini\\\[Common\] |
| eeRegLMRegist | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist or eeLM.ini\\\[Regist\] |
| eeRegConfig | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(pszConfig) or eeConfig.ini\\\[(pszConfig)\] |
| eeRegEmEditorPlugins | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(pszConfig) or eePlugins.ini\\\[(pszConfig)\] |
| eeRegEmEditorUsers | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(pszConfig) or eeUsers.ini\\\[(pszConfig)\] |

_strConfig_

用一个额外的字符串来指定键值当 eeRegConfig，eeRegEmEditorPlugin，或 eeRegEmEditorUsers 被选择时。

_strEntry_

指定要被检索的值的名称。

_strDefault_

指定默认值假如没有找到或不能检索该值。

## 版本

支持 EmEditor 8.00 或之后的版本。
