# TextColor 屬性 (DisplayItem 物件)

以 0 到 0xFFFFFF 的 RGB 值指定文字的顏色。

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

紅色位於最低的位元組，綠色位於下一個位元組，藍色位於最高的位元組：`red | ( green << 8 ) | ( blue << 16 )`。例如，純紅色為 0x0000FF。

## 範例

### \[JavaScript\]

以下範例會將註解的顏色變更為綠色。

```javascript
cfg = document.Config;
item = cfg.Display.ColorList.Item( eeColorComment );
item.TextColor = 0 | ( 128 << 8 ) | ( 0 << 16 );
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
