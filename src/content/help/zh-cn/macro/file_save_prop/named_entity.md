# NamedEntity 属性 (FileSaveProp 对象)

指定是否将编码中不存在的字符保存为 HTML 名称，例如 \&copy;。与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **使用命名实体引用** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.NamedEntity;
object.NamedEntity = b;
```

### \[VBScript\]

```vbscript
b = object.NamedEntity
object.NamedEntity = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileSave.NamedEntity = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
