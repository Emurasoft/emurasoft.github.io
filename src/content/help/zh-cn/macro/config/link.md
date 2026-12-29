# Link 属性 (Config 对象)

检索 [LinkProp 对象](../link_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Link;
```

### \[VBScript\]

```vbscript
Set obj = object.Link
```

## 示例

### \[JavaScript\]

下面的示例将打开链接的方式设置为必须双击。

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
