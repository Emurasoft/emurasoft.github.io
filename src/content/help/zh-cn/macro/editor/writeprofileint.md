# WriteProfileInt 方法 (Editor 对象)

设一个整数值到注册表中或一个取决于 EmEditor 设置的 INI 文件中。

### \[JavaScript\]

```javascript
editor.WriteProfileInt( nKey, strConfig, strEntry, nData );
```

### \[VBScript\]

```vbscript
editor.WriteProfileInt nKey, strConfig, strEntry, nData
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

用另一个字符串来指定键值当 eeRegConfig，eeRegEmEditorPlugins，或 eeRegEmEditorUsers 被选取。

`strEntry`

指定要写入的值的名称。

`nData`

指定要储存的数据。

## 示例

### \[JavaScript\]

下面的示例统计宏的运行次数。

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
editor.WriteProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", n + 1 );
```

## 版本

支持 EmEditor 8.00 或之后的版本。
