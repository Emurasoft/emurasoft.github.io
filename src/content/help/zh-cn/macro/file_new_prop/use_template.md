# UseTemplate 属性 (FileNewProp 对象)

指定是否以模板文件的文本作为新文件的初始内容。与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **使用模板** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.UseTemplate;
object.UseTemplate = b;
```

### \[VBScript\]

```vbscript
b = object.UseTemplate
object.UseTemplate = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileNew.UseTemplate = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
