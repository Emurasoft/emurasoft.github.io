# ColorList 屬性 (DisplayProp 物件)

為顏色清單檢索 [`DisplayList` 集合](../display_list/index)。

### \[JavaScript\]

```javascript
list = object.ColorList;
```

### \[VBScript\]

```vbscript
Set list = object.ColorList
```

## 範例

### \[JavaScript\]

以下範例會將註解的文字顏色變更為綠色。

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorComment ).TextColor = 128 << 8;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
