# General 属性 (Config 对象)

检索 [GeneralProp 对象](../general_prop/index)。

### \[JavaScript\]

```javascript
obj = object.General;
```

### \[VBScript\]

```vbscript
Set obj = object.General
```

## 示例

### \[JavaScript\]

下面的示例显示标尺和行号。

```javascript
cfg = document.Config;
cfg.General.ShowRuler = true;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
