# BackColor 属性 (DisplayItem 对象)

用 0 到 0xFFFFFF 的 RGB 值指定背景颜色。

### \[JavaScript\]

```javascript
rgb = item.BackColor;
item.BackColor = rgb;
```

### \[VBScript\]

```vbscript
rgb = item.BackColor
item.BackColor = rgb
```

## 备注

该值必须是从 0 到 0xFFFFFF 的 RGB 值。设置此属性会将 [BackMode](back_mode) 设为 0（自定义）。如果 [BackMode](back_mode) 为 1（默认）或 2（透明），此属性返回系统窗口背景颜色。

红色位于最低字节，绿色位于下一个字节，蓝色位于最高字节：`red | ( green << 8 ) | ( blue << 16 )`。例如，纯红色是 0x0000FF。

## 示例

### \[JavaScript\]

下面的示例将当前行的背景颜色更改为浅黄色。

```javascript
cfg = document.Config;
item = cfg.Display.ColorList.Item( eeColorCurrentLine );
item.BackColor = 255 | ( 255 << 8 ) | ( 224 << 16 );
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
