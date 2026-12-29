# CommentEnd 属性 (HighlightProp 对象)

指定单行或多行注释结尾的字符串。与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **注释** 群组框 \- **结束** 文本框相对应。

### \[JavaScript\]

```javascript
str = object.CommentEnd;
object.CommentEnd = str;
```

### \[VBScript\]

```vbscript
str = object.CommentEnd
object.CommentEnd = str
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Highlight.CommentEnd = "*/";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
