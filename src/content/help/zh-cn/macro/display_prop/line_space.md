# LineSpace 属性 (DisplayProp 对象)

指定行与行之间的间距，以行高的十分之一为单位。与配置属性中的 [**显示** 页面](../../dlg/properties/display/index) 上的 **行间距** 文本框相对应。

### \[JavaScript\]

```javascript
n = object.LineSpace;
object.LineSpace = n;
```

### \[VBScript\]

```vbscript
n = object.LineSpace
object.LineSpace = n
```

## 备注

该值可以是 -2 到 30。超出此范围的值会引发错误。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Display.LineSpace = 2;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
