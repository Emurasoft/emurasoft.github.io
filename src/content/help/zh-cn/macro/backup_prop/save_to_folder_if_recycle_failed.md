# SaveToFolderIfRecycleFailed 属性 (BackupProp 对象)

指定是否在驱动器（例如网络驱动器）没有回收站时，将备份保存到备份文件夹。与配置属性中 [**备份** 页面](../../dlg/properties/backup/index) 上的 **如果回收站不可用，则保存到备份文件夹** 复选框对应。

### \[JavaScript\]

```javascript
b = object.SaveToFolderIfRecycleFailed;
object.SaveToFolderIfRecycleFailed = b;
```

### \[VBScript\]

```vbscript
b = object.SaveToFolderIfRecycleFailed
object.SaveToFolderIfRecycleFailed = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Backup.SaveToFolderIfRecycleFailed = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
