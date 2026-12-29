# HorizontalGrid 属性 (ScrollProp 对象)

指定是否在每行下方显示水平线。与配置属性中 [**滚动** 页面](../../dlg/properties/scroll/index) 上的 **水平格线** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.HorizontalGrid;
object.HorizontalGrid = b;
```

### \[VBScript\]

```vbscript
b = object.HorizontalGrid
object.HorizontalGrid = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalGrid = true;
cfg.Save();
```

## 版本

支持 EmEditor 10.00 或之后的版本。
