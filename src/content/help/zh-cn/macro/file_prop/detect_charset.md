# DetectCharset 属性 (FileProp 对象)

指定是否使用文件中写明的编码，例如 HTML 中的 charset= 或 XML 中的 encoding=。与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **检测 HTML/XML 字符集** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.DetectCharset;
object.DetectCharset = b;
```

### \[VBScript\]

```vbscript
b = object.DetectCharset
object.DetectCharset = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.File.DetectCharset = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
