# QuoteContinue 属性 (HighlightProp 对象)

指定是否允许引号内的字符串延续到下一行。与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **引号内的字符串** 群组框 \- **延续到下一行** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.QuoteContinue;
object.QuoteContinue = b;
```

### \[VBScript\]

```vbscript
b = object.QuoteContinue
object.QuoteContinue = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Highlight.QuoteContinue = false;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
