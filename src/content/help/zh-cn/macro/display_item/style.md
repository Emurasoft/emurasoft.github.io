# Style 属性 (DisplayItem 对象)

指定文本的样式，例如粗体或下划线。

### \[JavaScript\]

```javascript
n = item.Style;
item.Style = n;
```

### \[VBScript\]

```vbscript
n = item.Style
item.Style = n
```

## 备注

nStyle 参数会是下列值之一。

|     |     |
| --- | --- |
| 0 | 标准 |
| 1 | 下划线 |
| 2 | 粗体 |
| 3 | 斜体 |
| 4 | 波形线 |
| 5 | 虚线 |
| 6 | 粗线 |

## 示例

### \[JavaScript\]

下面的示例为 URL 添加下划线。

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorURL ).Style = 1;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
