# InitialFolder 属性 (FileNewProp 对象)

指定保存新文件时“另存为”对话框显示的文件夹。仅当 [`SetInitialFolder`](set_initial_folder) 属性为 true 时使用。与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **初始文件夹** 文本框相对应。

### \[JavaScript\]

```javascript
s = object.InitialFolder;
object.InitialFolder = s;
```

### \[VBScript\]

```vbscript
s = object.InitialFolder
object.InitialFolder = s
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileNew.InitialFolder = "C:\\Work";
cfg.Save();
```

## 版本

支持 EmEditor 14.1 或之后的版本。
