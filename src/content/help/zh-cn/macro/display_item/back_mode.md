# BackMode 属性 (DisplayItem 对象)

指定背景使用该项目的颜色、默认颜色，还是不使用颜色。

### \[JavaScript\]

```javascript
nMode = item.BackMode;
item.BackMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = item.BackMode
item.BackMode = nMode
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

下面的示例使注释的背景变为透明。

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorComment ).BackMode = 2;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
