# IgnoreAfter 属性 (IndentProp 对象)

指定一个正则表达式。在与其匹配的行之后，缩进不会自动更改。与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **忽略正则表达式之后的内容** 文本框相对应。

### \[JavaScript\]

```javascript
s = object.IgnoreAfter;
object.IgnoreAfter = s;
```

### \[VBScript\]

```vbscript
s = object.IgnoreAfter
object.IgnoreAfter = s
```

## 备注

该字符串最多可以有 511 个字符。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Indent.IgnoreAfter = "^\\s*//";
cfg.Save();
```

## 版本

支持 EmEditor 9.00 或之后的版本。
