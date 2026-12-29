# CharacterSpace 属性 (DisplayProp 对象)

指定字符之间的间距，以像素为单位。与配置属性中的 [**显示** 页面](../../dlg/properties/display/index) 上的 **字符间距** 文本框相对应。

### \[JavaScript\]

```javascript
n = object.CharacterSpace;
object.CharacterSpace = n;
```

### \[VBScript\]

```vbscript
n = object.CharacterSpace
object.CharacterSpace = n
```

## 备注

该值可以是 0 到 30。超出此范围的值会引发错误。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Display.CharacterSpace = 1;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
