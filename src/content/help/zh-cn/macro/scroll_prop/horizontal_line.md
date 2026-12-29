# HorizontalLine 属性 (ScrollProp 对象)

指定是否在光标所在行显示水平线。与配置属性中 [**滚动** 页面](../../dlg/properties/scroll/index) 上的 **水平线** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.HorizontalLine;
object.HorizontalLine = b;
```

### \[VBScript\]

```vbscript
b = object.HorizontalLine
object.HorizontalLine = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalLine = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
