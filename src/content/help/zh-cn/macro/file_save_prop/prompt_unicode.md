# PromptUnicode 属性 (FileSaveProp 对象)

指定是否在文档包含编码中不存在的字符时显示消息。与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **当保存 Unicode 为 ANSI 时进行提示** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.PromptUnicode;
object.PromptUnicode = b;
```

### \[VBScript\]

```vbscript
b = object.PromptUnicode
object.PromptUnicode = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileSave.PromptUnicode = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
