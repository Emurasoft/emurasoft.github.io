# TextColor 屬性 (DisplayItem 物件)

指定物件的文字顏色。

### \[JavaScript\]

```javascript
rgb = item.TextColor;
item.TextColor = rgb;
```

### \[VBScript\]

```vbscript
rgb = item.TextColor
item.TextColor = rgb
```

## 備註

值必須是 0 到 0xFFFFFF 之間的 RGB 值。設定此屬性會將 [TextMode](text_mode) 設為 0 (自訂)。如果 [TextMode](text_mode) 為 1 (預設) 或 2 (透明)，此屬性會返回系統視窗的文字顏色。

## 版本

支援 EmEditor 7.00 或之後的版本。
