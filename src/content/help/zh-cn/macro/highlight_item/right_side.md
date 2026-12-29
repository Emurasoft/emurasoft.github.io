# RightSide 属性 (HighlightItem 对象)

指定是否从该单词一直高亮显示到行末。与配置属性中 [**高亮 (1)** 页面](../../dlg/properties/highlight1/index) 上的 **高亮单词及其右侧文本** 复选框相对应。

### \[JavaScript\]

```javascript
b = item.RightSide;
item.RightSide = b;
```

### \[VBScript\]

```vbscript
b = item.RightSide
item.RightSide = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置中第一个高亮显示的单词的此设置。

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).RightSide = true;
	cfg.Save();
}
```

## 版本

支持 EmEditor 7.00 或之后的版本。
