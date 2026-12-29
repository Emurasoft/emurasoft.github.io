# Name 属性 (FontItem 对象)

指定字体的名称，例如 "Consolas"。

### \[JavaScript\]

```javascript
s = item.Name;
item.Name = s;
```

### \[VBScript\]

```vbscript
s = item.Name
item.Name = s
```

## 示例

### \[JavaScript\]

下面的示例更改标准字体。

```javascript
cfg = document.Config;
item = cfg.Font.DisplayList.Item( eeFontNormal );
item.Name = "Consolas";
item.Size = 11;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
