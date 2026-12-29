# AutoSave 属性 (Config 对象)

检索 [AutoSaveProp 对象](../auto_save_prop/index)。

### \[JavaScript\]

```javascript
obj = object.AutoSave;
```

### \[VBScript\]

```vbscript
Set obj = object.AutoSave
```

## 示例

### \[JavaScript\]

下面的示例打开自动保存，每 5 分钟保存一次。

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.AutoSave.Interval = 5;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
