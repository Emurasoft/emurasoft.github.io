# Display 属性 (Config 对象)

检索
[DisplayProp 对象](../display_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Display;
```

### \[VBScript\]

```vbscript
Set obj = object.Display
```

## 示例

### \[JavaScript\]

下面的示例更改行间距。

```javascript
cfg = document.Config;
cfg.Display.LineSpace = 4;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
