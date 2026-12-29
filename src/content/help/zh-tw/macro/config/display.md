# Display 屬性 (Config 物件)

檢索
[DisplayProp 物件](../display_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Display;
```

### \[VBScript\]

```vbscript
Set obj = object.Display
```

## 範例

### \[JavaScript\]

以下範例會變更行距。

```javascript
cfg = document.Config;
cfg.Display.LineSpace = 4;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
