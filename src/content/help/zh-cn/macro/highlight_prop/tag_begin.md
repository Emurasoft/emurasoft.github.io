# TagBegin 属性 (HighlightProp 对象)

指定标签开头的字符。与配置属性中 [**高亮（1）** 页面](../../dlg/properties/highlight1/index) 上的 **开始标签** 文本框相对应。

### \[JavaScript\]

```javascript
str = object.TagBegin;
object.TagBegin = str;
```

### \[VBScript\]

```vbscript
str = object.TagBegin
object.TagBegin = str
```

## 备注

仅使用字符串的第一个字符。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Highlight.TagBegin = "<";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
