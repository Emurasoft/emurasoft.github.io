# VerticalPage 属性 (ScrollProp 对象)

指定是否始终允许在最后一行之后继续向下滚动一页。与配置属性中 [**滚动** 页面](../../dlg/properties/scroll/index) 上的 **总是启用1页垂直滚动** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.VerticalPage;
object.VerticalPage = b;
```

### \[VBScript\]

```vbscript
b = object.VerticalPage
object.VerticalPage = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Scroll.VerticalPage = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
