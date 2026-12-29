# UnicodeSignature 属性 (FileNewProp 对象)

指定是否为 UTF-8 或 UTF-16 的新文件添加 Unicode 签名 (BOM)。与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **添加 Unicode 签名(BOM)** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.UnicodeSignature;
object.UnicodeSignature = b;
```

### \[VBScript\]

```vbscript
b = object.UnicodeSignature
object.UnicodeSignature = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
