# Enabled 属性 (AutoSaveProp 对象)

指定是否定期自动保存文档。与配置属性中 [**自动保存** 页面](../../dlg/properties/autosave/index) 上的 **自动保存间隔** 复选框对应。

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
