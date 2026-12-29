# Folder 属性 (BackupProp 对象)

指定备份文件夹。不含反斜杠的名称（例如 "backup"）表示各文件所在文件夹的子文件夹。与配置属性中 [**备份** 页面](../../dlg/properties/backup/index) 上的 **备份文件夹** 文本框对应。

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
cfg.Backup.Folder = "C:\\Backup";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
