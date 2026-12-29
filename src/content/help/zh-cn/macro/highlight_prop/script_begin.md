# ScriptBegin 属性 (HighlightProp 对象)

指定文档中脚本开头的字符串。与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **脚本** 群组框 \- **开始** 文本框相对应。

### \[JavaScript\]

```javascript
str = object.ScriptBegin;
object.ScriptBegin = str;
```

### \[VBScript\]

```vbscript
str = object.ScriptBegin
object.ScriptBegin = str
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Highlight.ScriptBegin = "<%";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
