# Case 属性 (HighlightItem 对象)

指定是否仅在大小写匹配时高亮显示该单词。与配置属性中 [**高亮 (1)** 页面](../../dlg/properties/highlight1/index) 上的 **匹配大小写** 复选框相对应。

### \[JavaScript\]

```javascript
b = item.Case;
item.Case = b;
```

### \[VBScript\]

```vbscript
b = item.Case
item.Case = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置中第一个高亮显示的单词的此设置。

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).Case = true;
	cfg.Save();
}
```

## 版本

支持 EmEditor 7.00 或之后的版本。
