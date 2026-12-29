# Italic 属性 (FontItem 对象)

指定字体是否为斜体。

### \[JavaScript\]

```javascript
b = item.Italic;
item.Italic = b;
```

### \[VBScript\]

```vbscript
b = item.Italic
item.Italic = b
```

## 示例

### \[JavaScript\]

下面的示例确保标准字体不是斜体。

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Italic = false;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
