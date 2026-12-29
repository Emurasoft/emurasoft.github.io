# DefaultExtension 属性 (FileSaveProp 对象)

指定在“另存为”对话框中没有输入扩展名时，EmEditor 添加的扩展名。与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **默认扩展名** 文本框相对应。

### \[JavaScript\]

```javascript
s = object.DefaultExtension;
object.DefaultExtension = s;
```

### \[VBScript\]

```vbscript
s = object.DefaultExtension
object.DefaultExtension = s
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileSave.DefaultExtension = "txt";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
