# SaveToSameFolder 属性 (BackupProp 对象)

指定是否在每次保存文件时，将文件的旧版本保留在同一文件夹中。与配置属性中 [**备份** 页面](../../dlg/properties/backup/index) 上的 **保存备份文件到源文件所在文件夹** 复选框对应。

### \[JavaScript\]

```javascript
b = object.SaveToSameFolder;
object.SaveToSameFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToSameFolder
object.SaveToSameFolder = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Backup.SaveToSameFolder = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
