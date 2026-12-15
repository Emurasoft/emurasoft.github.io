# GetProfileString 方法 (Editor 对象)

按 EmEditor 的设定，从注册表或一个 INI 文件上检索指定项目的字符串值。

### \[JavaScript\]

```javascript
str = editor.GetProfileString( nKey, strConfig, strEntry, strDefault );
```

### \[VBScript\]

```vbscript
str = editor.GetProfileString( nKey, strConfig, strEntry, strDefault )
```

## 参数

`nKey`

用下列值之一来指定一个键值。eeRegConfig、
eeRegEmEditorPlugins 和 eeRegEmEditorUsers 需要 `strConfig` 参数来指定键值。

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

`strDefault`

指定默认值假如没有找到或不能检索该值。

## 示例

此示例说明如何检索 64 位整数值。

### \[JavaScript\]

```javascript
nHigh = 0;
nLow = 0;
s = editor.GetProfileString( eeRegCommon, "", "FindFlag", "0" );
if( s.length == 18 && s.substr( 0, 2 ) == "0x" ) {
nHigh = parseInt( s.substr( 2, 8 ), 16 );
nLow = parseInt( s.substr( 10, 8 ), 16 );
}
```

## 版本

支持 EmEditor 8.00 或之后的版本。
