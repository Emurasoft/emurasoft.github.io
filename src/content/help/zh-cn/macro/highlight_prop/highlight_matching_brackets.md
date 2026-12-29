# HighlightMatchingBrackets 属性 (HighlightProp 对象)

指定是否在光标位于括号处时，高亮显示配对的括号。与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **高亮配对括号** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.HighlightMatchingBrackets;
object.HighlightMatchingBrackets = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightMatchingBrackets
object.HighlightMatchingBrackets = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Highlight.HighlightMatchingBrackets = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
