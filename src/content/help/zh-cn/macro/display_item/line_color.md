# LineColor 属性 (DisplayItem 对象)

用 0 到 0xFFFFFF 的 RGB 值指定下划线的颜色。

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

## 备注

该值必须是从 0 到 0xFFFFFF 的 RGB 值。

红色位于最低字节，绿色位于下一个字节，蓝色位于最高字节：`red | ( green << 8 ) | ( blue << 16 )`。例如，纯红色是 0x0000FF。

## 版本

支持 EmEditor Professional v19.1 或之后的版本。
