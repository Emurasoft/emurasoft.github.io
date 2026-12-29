# EscapeCharacter 属性 (HighlightProp 对象)

指定使字符串中的引号成为普通字符的转义字符。与配置属性中 [**高亮（2）** 页面](../../dlg/properties/highlight2/index) 上的 **引号内的字符串** 群组框 \- **转义字符** 文本框相对应。

### \[JavaScript\]

```javascript
str = object.EscapeCharacter;
object.EscapeCharacter = str;
```

### \[VBScript\]

```vbscript
str = object.EscapeCharacter
object.EscapeCharacter = str
```

## 备注

仅使用字符串的第一个字符。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Highlight.EscapeCharacter = "\\";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
