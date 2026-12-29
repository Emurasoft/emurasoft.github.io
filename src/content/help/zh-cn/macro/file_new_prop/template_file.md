# TemplateFile 属性 (FileNewProp 对象)

指定一个模板文件，新文件会以该文件的文本作为初始内容。仅当 [`UseTemplate`](use_template) 属性为 true 时使用。与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **模板文件** 文本框相对应。

### \[JavaScript\]

```javascript
s = object.TemplateFile;
object.TemplateFile = s;
```

### \[VBScript\]

```vbscript
s = object.TemplateFile
object.TemplateFile = s
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileNew.TemplateFile = "C:\\Work\\template.txt";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
