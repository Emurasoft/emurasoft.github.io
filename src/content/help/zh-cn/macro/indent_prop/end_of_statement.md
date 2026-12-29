# EndOfStatement 属性 (IndentProp 对象)

指定表示语句结束的字符。与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **语句结束** 文本框相对应。

### \[JavaScript\]

```javascript
s = object.EndOfStatement;
object.EndOfStatement = s;
```

### \[VBScript\]

```vbscript
s = object.EndOfStatement
object.EndOfStatement = s
```

## 备注

该值取决于 [RegExp](reg_exp) 属性。如果 RegExp 为 `false`，仅使用字符串的第一个字符。如果 RegExp 为 `true`，整个字符串会被用作正则表达式，最多 511 个字符。请在设置此属性之前设置 RegExp 属性。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Indent.EndOfStatement = ";";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
