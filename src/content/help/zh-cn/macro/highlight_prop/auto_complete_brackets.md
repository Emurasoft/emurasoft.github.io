# AutoCompleteBrackets 属性 (HighlightProp 对象)

指定是否在输入左括号或左引号时，自动插入右括号或右引号。与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **自动完成括号/引号** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.AutoCompleteBrackets;
object.AutoCompleteBrackets = b;
```

### \[VBScript\]

```vbscript
b = object.AutoCompleteBrackets
object.AutoCompleteBrackets = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Highlight.AutoCompleteBrackets = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
