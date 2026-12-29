# PromptRename 属性 (FileSaveProp 对象)

指定是否在重命名文件时，先显示消息再删除旧文件。与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **更名时在删除旧文件前提示** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.PromptRename;
object.PromptRename = b;
```

### \[VBScript\]

```vbscript
b = object.PromptRename
object.PromptRename = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileSave.PromptRename = true;
cfg.Save();
```

## 版本

支持 EmEditor 13 或之后的版本。
