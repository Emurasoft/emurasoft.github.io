# SmoothSpeed 属性 (ScrollProp 对象)

指定平滑滚动的速度。与配置属性中 [**滚动** 页面](../../dlg/properties/scroll/index) 上的 **速度** 滑块 相对应。

### \[JavaScript\]

```javascript
n = object.SmoothSpeed;
object.SmoothSpeed = n;
```

### \[VBScript\]

```vbscript
n = object.SmoothSpeed
object.SmoothSpeed = n
```

## 备注

该值可以是 1 到 9。超出此范围的值会引发错误。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Scroll.SmoothSpeed = 5;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
