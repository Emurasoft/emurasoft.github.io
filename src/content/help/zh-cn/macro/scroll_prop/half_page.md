# HalfPage 属性 (ScrollProp 对象)

指定是否在按 PageUp 和 PageDown 键时滚动半页。与配置属性中 [**滚动** 页面](../../dlg/properties/scroll/index) 上的 **滚动半页** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.HalfPage;
object.HalfPage = b;
```

### \[VBScript\]

```vbscript
b = object.HalfPage
object.HalfPage = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Scroll.HalfPage = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
