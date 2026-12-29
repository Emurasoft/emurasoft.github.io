# Enabled 属性 (NoWrapItem 对象)

指定是否将该单词保持在同一行中。

### \[JavaScript\]

```javascript
b = item.Enabled;
item.Enabled = b;
```

### \[VBScript\]

```vbscript
b = item.Enabled
item.Enabled = b
```

## 示例

### \[JavaScript\]

下面的示例添加一个单词，然后将其关闭。

```javascript
cfg = document.Config;
cfg.NoWrap.List.Add( "New York", true );
cfg.NoWrap.List.Item( "New York" ).Enabled = false;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
