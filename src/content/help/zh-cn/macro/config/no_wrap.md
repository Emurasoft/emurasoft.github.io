# NoWrap 属性 (Config 对象)

检索 [NoWrapProp 对象](../no_wrap_prop/index)。

### \[JavaScript\]

```javascript
obj = object.NoWrap;
```

### \[VBScript\]

```vbscript
Set obj = object.NoWrap
```

## 示例

### \[JavaScript\]

下面的示例添加不在行末断开的单词。

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
