# Size 属性 (FontItem 对象)

用点数指定字体的大小。可以使用半点，例如 10.5。

### \[JavaScript\]

```javascript
n = item.Size;
item.Size = n;
```

### \[VBScript\]

```vbscript
n = item.Size
item.Size = n
```

## 示例

### \[JavaScript\]

下面的示例将标准字体增大 2 点。

```javascript
cfg = document.Config;
ft = cfg.Font.DisplayList.Item( eeFontNormal );
ft.Size = ft.Size + 2;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
