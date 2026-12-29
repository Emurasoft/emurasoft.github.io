# HighlightMatchingTag 属性 (HighlightProp 对象)

指定是否在光标位于 XML 或 XHTML 文档的标签中时，高亮显示配对的标签。与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **高亮配对标签** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.HighlightMatchingTag;
object.HighlightMatchingTag = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightMatchingTag
object.HighlightMatchingTag = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Highlight.HighlightMatchingTag = true;
cfg.Save();
```

## 版本

支持 EmEditor 13.0.4 或之后的版本。
