# Wrap 属性 (Config 对象)

检索 [WrapProp 对象](../wrap_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Wrap;
```

### \[VBScript\]

```vbscript
Set obj = object.Wrap
```

## 示例

### \[JavaScript\]

下面的示例不在行末断开单词。

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
