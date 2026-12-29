# DetectUTF8 属性 (FileProp 对象)

指定是否检查文件的编码是否为 UTF-8。与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **检测 UTF-8** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.DetectUTF8;
object.DetectUTF8 = b;
```

### \[VBScript\]

```vbscript
b = object.DetectUTF8
object.DetectUTF8 = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
