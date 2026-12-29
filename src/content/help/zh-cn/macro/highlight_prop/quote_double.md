# QuoteDouble 属性 (HighlightProp 对象)

指定是否高亮显示双引号内的字符串。与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **引号内的字符串** 群组框 \- **双引号** \["..."\] 复选框相对应。

### \[JavaScript\]

```javascript
b = object.QuoteDouble;
object.QuoteDouble = b;
```

### \[VBScript\]

```vbscript
b = object.QuoteDouble
object.QuoteDouble = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Highlight.QuoteDouble = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
