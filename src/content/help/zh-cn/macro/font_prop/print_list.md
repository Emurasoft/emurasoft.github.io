# PrintList 属性 (FontProp 对象)

检索用于打印的 [FontList 集合](../font_list/index)。

### \[JavaScript\]

```javascript
list = object.PrintList;
```

### \[VBScript\]

```vbscript
Set list = object.PrintList
```

## 示例

### \[JavaScript\]

下面的示例使用另一种字体进行打印。

```javascript
cfg = document.Config;
cfg.Font.SameFontPrint = false;
cfg.Font.PrintList.Item( eeFontNormal ).Name = "Courier New";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
