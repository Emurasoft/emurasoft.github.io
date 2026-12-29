# SetInitialFolder 属性 (FileNewProp 对象)

指定是否在保存新文件时，让“另存为”对话框显示 [`InitialFolder`](initial_folder) 属性的文件夹。与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **设置初始文件夹** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.SetInitialFolder;
object.SetInitialFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SetInitialFolder
object.SetInitialFolder = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileNew.SetInitialFolder = true;
cfg.Save();
```

## 版本

支持 EmEditor 14.1 或之后的版本。
