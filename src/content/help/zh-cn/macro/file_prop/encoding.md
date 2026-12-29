# Encoding 属性 (FileProp 对象)

指定打开文件时的编码。如果 EmEditor 未检测到其他编码，则使用此编码。与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **文件打开时的编码** 下拉列表框相对应。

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
cfg.File.Encoding = eeEncodingUTF8;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
