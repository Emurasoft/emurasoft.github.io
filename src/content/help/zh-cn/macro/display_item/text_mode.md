# TextMode 属性 (DisplayItem 对象)

指定文本使用该项目的颜色、默认颜色，还是不使用自己的颜色。

### \[JavaScript\]

```javascript
nMode = item.TextMode;
item.TextMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = item.TextMode
item.TextMode = nMode
```

## 备注

nMode 参数会是下列值之一。

|     |     |
| --- | --- |
| 0 | 自定义 |
| 1 | 默认 |
| 2 | 透明 |

## 示例

### \[JavaScript\]

下面的示例使所选文本保留选择之前的颜色。

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorSelection ).TextMode = 2;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
