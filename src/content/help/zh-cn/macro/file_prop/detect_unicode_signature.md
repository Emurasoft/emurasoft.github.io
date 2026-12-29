# DetectUnicodeSignature 属性 (FileProp 对象)

指定是否根据文件的 Unicode 签名 (BOM) 选择编码。与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **检测 Unicode 签名(BOM)** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.DetectUnicodeSignature;
object.DetectUnicodeSignature = b;
```

### \[VBScript\]

```vbscript
b = object.DetectUnicodeSignature
object.DetectUnicodeSignature = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.File.DetectUnicodeSignature = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
