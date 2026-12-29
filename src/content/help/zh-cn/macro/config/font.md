# Font 属性 (Config 对象)

检索 [FontProp 对象](../font_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Font;
```

### \[VBScript\]

```vbscript
Set obj = object.Font
```

## 示例

### \[JavaScript\]

下面的示例更改标准字体的大小。

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Size = 12;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
