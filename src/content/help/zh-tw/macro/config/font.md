# Font 屬性 (Config 物件)

檢索 [FontProp 物件](../font_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Font;
```

### \[VBScript\]

```vbscript
Set obj = object.Font
```

## 範例

### \[JavaScript\]

以下範例會變更標準字型的大小。

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Size = 12;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
