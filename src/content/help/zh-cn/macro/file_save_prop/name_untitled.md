# NameUntitled 属性 (FileSaveProp 对象)

指定是否将无标题文档的第一行用作文件名。与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **自动为无标题文档命名** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.NameUntitled;
object.NameUntitled = b;
```

### \[VBScript\]

```vbscript
b = object.NameUntitled
object.NameUntitled = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileSave.NameUntitled = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
