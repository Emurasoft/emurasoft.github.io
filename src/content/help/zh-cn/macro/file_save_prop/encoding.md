# Encoding 属性 (FileSaveProp 对象)

指定保存文件时的编码。与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **编码** 下拉列表框相对应。

### \[JavaScript\]

```javascript
n = object.Encoding;
object.Encoding = n;
```

### \[VBScript\]

```vbscript
n = object.Encoding
object.Encoding = n
```

## 参数

`n`

从 [编码常数](../const/const_encoding) 中选择或指定任何用于 Windows 操作系统的代码页。如果该编码不可用，会出现错误。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileSave.Encoding = eeEncodingUTF8;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
