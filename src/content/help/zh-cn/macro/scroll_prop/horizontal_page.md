# HorizontalPage 属性 (ScrollProp 对象)

指定是否始终允许向右滚动一页，即使行很短。与配置属性中 [**滚动** 页面](../../dlg/properties/scroll/index) 上的 **总是启用1页水平滚动** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.HorizontalPage;
object.HorizontalPage = b;
```

### \[VBScript\]

```vbscript
b = object.HorizontalPage
object.HorizontalPage = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalPage = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
