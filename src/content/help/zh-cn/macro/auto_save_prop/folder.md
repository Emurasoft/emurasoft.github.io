# Folder 属性 (AutoSaveProp 对象)

指定用于保存自动保存文件的文件夹。仅当 [`SaveToFolder`](save_to_folder) 属性为 true 时使用。与配置属性中 [**自动保存** 页面](../../dlg/properties/autosave/index) 上的 **自动保存文件夹** 文本框对应。

### \[JavaScript\]

```javascript
s = object.Folder;
object.Folder = s;
```

### \[VBScript\]

```vbscript
s = object.Folder
object.Folder = s
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.AutoSave.Folder = "C:\\AutoSave";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
