# Bold 属性 (FontItem 对象)

指定字体是否为粗体。

### \[JavaScript\]

```javascript
b = item.Bold;
item.Bold = b;
```

### \[VBScript\]

```vbscript
b = item.Bold
item.Bold = b
```

## 示例

### \[JavaScript\]

下面的示例将标准字体设置为粗体。

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Bold = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
