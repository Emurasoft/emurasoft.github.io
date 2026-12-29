# General 屬性 (Config 物件)

檢索 [GeneralProp 物件](../general_prop/index)。

### \[JavaScript\]

```javascript
obj = object.General;
```

### \[VBScript\]

```vbscript
Set obj = object.General
```

## 範例

### \[JavaScript\]

以下範例會顯示尺規和行號。

```javascript
cfg = document.Config;
cfg.General.ShowRuler = true;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
