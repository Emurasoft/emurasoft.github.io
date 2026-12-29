# DetectTSV 属性 (FileProp 对象)

指定是否在文件符合第二个 CSV 格式时，以该 CSV 模式打开文件。与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **要检测的 CSV 文件** 列表框中的第二个 CSV 格式相对应。

### \[JavaScript\]

```javascript
b = object.DetectTSV;
object.DetectTSV = b;
```

### \[VBScript\]

```vbscript
b = object.DetectTSV
object.DetectTSV = b
```

## 备注

此属性适用于 **自定义** 对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上定义的第二个 CSV 格式。默认情况下，第二个 CSV 格式为 **制表符分隔**。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.File.DetectTSV = true;
cfg.Save();
```

## 版本

支持 EmEditor 9.00 或之后的版本。
