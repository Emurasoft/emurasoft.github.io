# QuoteMarks 属性 (DisplayProp 对象)

指定引用行开头的字符，例如电子邮件中的 >。与配置属性中的 [**显示** 页面](../../dlg/properties/display/index) 上的 **引用标记** 文本框相对应。

### \[JavaScript\]

```javascript
s = object.QuoteMarks;
object.QuoteMarks = s;
```

### \[VBScript\]

```vbscript
s = object.QuoteMarks
object.QuoteMarks = s
```

## 备注

该字符串最多可以有 39 个字符。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Display.QuoteMarks = ">|";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
