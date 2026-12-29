# TextLength 属性（Document 对象）

检索文档文本的长度。如果文档包含超过 0x7fffffff 个 UTF-16 字符，则该属性会被截断为该长度。

### \[JavaScript\]

```javascript
len = document.TextLength;
```

### \[VBScript\]

```vbscript
len = document.TextLength
```

## 备注

长度包括换行符。CR+LF 计为两个字符。

## 示例

### \[JavaScript\]

下面的示例显示文档中的字符数。

```javascript
alert( document.TextLength );
```

## 版本

支持 EmEditor Professional 26.3 或更高的版本。
