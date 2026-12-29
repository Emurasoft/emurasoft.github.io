# HorizontalBar 属性 (ScrollProp 对象)

指定何时显示水平滚动条。与配置属性中 [**滚动** 页面](../../dlg/properties/scroll/index) 上的 **水平滚动条** 下拉列表框相对应。

### \[JavaScript\]

```javascript
n = object.HorizontalBar;
object.HorizontalBar = n;
```

### \[VBScript\]

```vbscript
n = object.HorizontalBar
object.HorizontalBar = n
```

## 备注

该值为下列值之一。

|     |     |
| --- | --- |
| 0 | 不显示水平滚动条。 |
| 1 | 仅在需要时显示水平滚动条。 |
| 2 | 始终显示水平滚动条。 |

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalBar = 1;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
