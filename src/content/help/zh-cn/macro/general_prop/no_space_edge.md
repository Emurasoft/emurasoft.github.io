# NoSpaceEdge 属性 (GeneralProp 对象)

指定是否在不显示行号时，让文本紧靠窗口的左边缘。与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **窗口左边缘不留空白** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.NoSpaceEdge;
object.NoSpaceEdge = b;
```

### \[VBScript\]

```vbscript
b = object.NoSpaceEdge
object.NoSpaceEdge = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.General.NoSpaceEdge = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
