# LineComment2 属性 (HighlightProp 对象)

指定行注释开头的第二种字符串。注释一直延续到行末。与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **注释** 群组框 \- **行注释** (2) 文本框相对应。

### \[JavaScript\]

```javascript
str = object.LineComment2;
object.LineComment2 = str;
```

### \[VBScript\]

```vbscript
str = object.LineComment2
object.LineComment2 = str
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Highlight.LineComment2 = "#";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
