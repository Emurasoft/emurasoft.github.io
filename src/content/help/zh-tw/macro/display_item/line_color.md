# LineColor 屬性 (DisplayItem 物件)

以 0 到 0xFFFFFF 的 RGB 值指定底線的顏色。

### \[JavaScript\]

```javascript
rgb = item.LineColor;
item.LineColor = rgb;
```

### \[VBScript\]

```vbscript
rgb = item.LineColor
item.LineColor = rgb
```

## 備註

值必須是 0 到 0xFFFFFF 之間的 RGB 值。

紅色位於最低的位元組，綠色位於下一個位元組，藍色位於最高的位元組：`red | ( green << 8 ) | ( blue << 16 )`。例如，純紅色為 0x0000FF。

## 版本

支援 EmEditor Professional v19.1 或之後的版本。
