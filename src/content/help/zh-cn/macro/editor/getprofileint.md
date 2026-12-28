# GetProfileInt 方法 (Editor 对象)

按 EmEditor 的设定，从注册表或一个 INI 文件上检索指定项目的整数值。

### \[JavaScript\]

```javascript
n = editor.GetProfileInt( nKey, strConfig, strEntry, nDefault );
```

### \[VBScript\]

```vbscript
n = editor.GetProfileInt( nKey, strConfig, strEntry, nDefault )
```

## 参数

`nKey`

用下列值之一来指定一个键值。eeRegConfig、eeRegEmEditorPlugins 和 eeRegEmEditorUsers 需要 `strConfig` 参数来指定键值。

|     |     |
| --- | --- |
| eeRegCommon | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common 或 eeCommon.ini\\\[Common\] |
| eeRegRegist | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist 或 eeCommon.ini\\\[Regist\] |
| eeRegLMCommon | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common 或 eeLM.ini\\\[Common\] |
| eeRegLMRegist | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist 或 eeLM.ini\\\[Regist\] |
| eeRegConfig | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(strConfig) 或 eeConfig.ini\\\[(strConfig)\] |
| eeRegEmEditorPlugins | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(strConfig) 或 eePlugins.ini\\\[(strConfig)\] |
| eeRegEmEditorUsers | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(strConfig) 或 eeUsers.ini\\\[(strConfig)\] |

`strConfig`

用一个额外的字符串来指定键值当 eeRegConfig，eeRegEmEditorPlugins，或 eeRegEmEditorUsers 被选择时。

`strEntry`

指定要被检索的值的名称。

`nDefault`

指定默认值假如没有找到或不能检索该值。指定 `eeQueryDefault`，可以检索 EmEditor 中该项的默认值。如果 EmEditor 中没有该项，则会发生错误。

## 示例

### \[JavaScript\]

下面的示例显示宏使用 WriteProfileInt 方法保存的数字。

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
alert( n );
```

## 版本

支持 EmEditor 8.00 或之后的版本。
