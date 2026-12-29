# NumericEntity 属性 (FileSaveProp 对象)

指定是否将编码中不存在的字符保存为数字，例如 \&\#10070;。与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **把 Unicode 保存为 HTML/XML 字符引用** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.NumericEntity;
object.NumericEntity = b;
```

### \[VBScript\]

```vbscript
b = object.NumericEntity
object.NumericEntity = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileSave.NumericEntity = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
