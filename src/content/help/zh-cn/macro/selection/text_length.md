# TextLength 属性（Selection 对象）

获取所选文本的长度。如果长度以 UTF-16 字符计超过 0x7fffffff，则该属性会被截断到该长度。

### \[JavaScript\]

```javascript
len = document.selection.TextLength;
```

### \[VBScript\]

```vbscript
len = document.selection.TextLength
```

## 备注

长度包括换行符。CR+LF 计为两个字符。

## 示例

### \[JavaScript\]

下面的示例在状态栏上显示所选的字符数。

```javascript
status = document.selection.TextLength + " characters";
```

## 版本

支持 EmEditor Professional 26.1 或更高版本。
