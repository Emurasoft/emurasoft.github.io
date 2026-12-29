# DoubleClickOnly 属性 (LinkProp 对象)

指定是否禁止通过单击打开链接和其他活动字符串。与配置属性中 [**链接** 页面](../../dlg/properties/link/index) 上的 **仅允许双击** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.DoubleClickOnly;
object.DoubleClickOnly = b;
```

### \[VBScript\]

```vbscript
b = object.DoubleClickOnly
object.DoubleClickOnly = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
