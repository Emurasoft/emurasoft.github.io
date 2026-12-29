# Smooth 属性 (ScrollProp 对象)

指定是否平滑滚动窗口。与配置属性中 [**滚动** 页面](../../dlg/properties/scroll/index) 上的 **平滑滚动** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.Smooth;
object.Smooth = b;
```

### \[VBScript\]

```vbscript
b = object.Smooth
object.Smooth = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Scroll.Smooth = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
