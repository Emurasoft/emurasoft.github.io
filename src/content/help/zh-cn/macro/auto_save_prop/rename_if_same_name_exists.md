# RenameIfSameNameExists 属性 (AutoSaveProp 对象)

指定是否在同名文件已存在时，为自动保存的文件使用其他名称。与配置属性中 [**自动保存** 页面](../../dlg/properties/autosave/index) 上的 **如果文件名已存在，重命名文件** 复选框对应。

### \[JavaScript\]

```javascript
b = object.RenameIfSameNameExists;
object.RenameIfSameNameExists = b;
```

### \[VBScript\]

```vbscript
b = object.RenameIfSameNameExists
object.RenameIfSameNameExists = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.AutoSave.RenameIfSameNameExists = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
