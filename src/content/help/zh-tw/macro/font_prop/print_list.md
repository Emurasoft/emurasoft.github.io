# PrintList 屬性 (FontProp 物件)

檢索用於列印的 [FontList 集合](../font_list/index)。

### \[JavaScript\]

```javascript
list = object.PrintList;
```

### \[VBScript\]

```vbscript
Set list = object.PrintList
```

## 範例

### \[JavaScript\]

以下範例會在列印時使用其他字型。

```javascript
cfg = document.Config;
cfg.Font.SameFontPrint = false;
cfg.Font.PrintList.Item( eeFontNormal ).Name = "Courier New";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
