# Text 属性 (Document 对象)

检索文档文本。如果文本过长，该属性将失败。使用 V8 时，支持的最大长度（以 UTF-16 字符计）为 0x19fffffe；否则为 0x3ffffffe。

### \[JavaScript\]

```javascript
str = document.Text;
```

### \[VBScript\]

```vbscript
str = document.Text
```

## 示例

### \[JavaScript\]

下面的示例显示文档中的单词数。

```javascript
words = document.Text.match( /\S+/g );
alert( words ? words.length : 0 );
```

## 版本

支持 EmEditor Professional 26.3 或更高的版本。
