# DetectAll 属性 (FileProp 对象)

指定是否在打开文件时从所有可用的编码中推测编码。推测结果可能有误，尤其是对于较小的文件。与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **全部检测** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.DetectAll;
object.DetectAll = b;
```

### \[VBScript\]

```vbscript
b = object.DetectAll
object.DetectAll = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.File.DetectAll = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
