# Highlight 属性 (Config 对象)

检索 [HighlightProp 对象](../highlight_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Highlight;
```

### \[VBScript\]

```vbscript
Set obj = object.Highlight
```

## 示例

### \[JavaScript\]

下面的示例添加要高亮显示的单词。

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "TODO", 0, true, false, false, true, false, false );
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
