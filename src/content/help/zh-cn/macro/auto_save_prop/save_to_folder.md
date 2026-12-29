# SaveToFolder 属性 (AutoSaveProp 对象)

指定是否将自动保存的文件保存到自动保存文件夹，而不是替换原始文件。仅当此属性为 true 时，才会保存无标题文档。与配置属性中 [**自动保存** 页面](../../dlg/properties/autosave/index) 上的 **保存到自动保存文件夹** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.SaveToFolder;
object.SaveToFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToFolder
object.SaveToFolder = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.AutoSave.SaveToFolder = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
