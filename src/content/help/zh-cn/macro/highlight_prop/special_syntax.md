# SpecialSyntax 属性 (HighlightProp 对象)

指定特殊语法，例如 HTML 或 Markdown。与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **特殊语法** 下拉列表框相对应。

### \[JavaScript\]

```javascript
n = object.SpecialSyntax;
object.SpecialSyntax = n;
```

### \[VBScript\]

```vbscript
n = object.SpecialSyntax
object.SpecialSyntax = n
```

## 备注

该值为下列值之一。超出此范围的值会引发错误。

|     |     |
| --- | --- |
| 0 | (无) |
| 1 | HTML |
| 2 | HTML-内嵌 |
| 3 | Markdown |

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Highlight.SpecialSyntax = 0;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
