# AlwaysEnabled 属性 (FileSaveProp 对象)

指定是否在文档未更改时也允许使用“保存”命令。与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **总是启用保存(即使文件未被修改)** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.AlwaysEnabled;
object.AlwaysEnabled = b;
```

### \[VBScript\]

```vbscript
b = object.AlwaysEnabled
object.AlwaysEnabled = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileSave.AlwaysEnabled = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
