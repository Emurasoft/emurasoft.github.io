# RegExp 属性 (HighlightItem 对象)

指定是否将该单词视为正则表达式。与配置属性中 [**高亮 (1)** 页面](../../dlg/properties/highlight1/index) 上的 **正则表达式** 复选框相对应。

### \[JavaScript\]

```javascript
b = item.RegExp;
item.RegExp = b;
```

### \[VBScript\]

```vbscript
b = item.RegExp
item.RegExp = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置中第一个高亮显示的单词的此设置。

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).RegExp = true;
	cfg.Save();
}
```

## 版本

支持 EmEditor 7.00 或之后的版本。
