# HighlightCharRef 属性 (HighlightProp 对象)

指定是否将 HTML 字符引用（例如 \&copy;）作为活动字符串。与配置属性中 [**链接** 页面](../../dlg/properties/link/index) 上的 **活动字符串** 列表框中的 **HTML 字符引用** 项目相对应。此属性不影响通用字符名称 (UCN)。

### \[JavaScript\]

```javascript
b = object.HighlightCharRef;
object.HighlightCharRef = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightCharRef
object.HighlightCharRef = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Highlight.HighlightCharRef = true;
cfg.Save();
```

## 版本

支持 EmEditor 11.00 或之后的版本。
