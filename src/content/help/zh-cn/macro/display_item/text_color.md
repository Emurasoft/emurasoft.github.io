# TextColor 属性 (DisplayItem 对象)

指定对象的文本颜色。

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

## 备注

该值必须是从 0 到 0xFFFFFF 的 RGB 值。设置此属性会将 [TextMode](text_mode) 设为 0（自定义）。如果 [TextMode](text_mode) 为 1（默认）或 2（透明），此属性返回系统窗口文本颜色。

## 版本

支持 EmEditor 7.00 或之后的版本。
