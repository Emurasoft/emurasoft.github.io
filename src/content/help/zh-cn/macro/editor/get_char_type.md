# GetCharType 方法 (Editor 对象)

检索指定字符的类型。

### \[JavaScript\]

```javascript
nType = editor.GetCharType( strChar );
```

### \[VBScript\]

```vbscript
nType = editor.GetCharType( strChar )
```

## 参数

`strChar`

指定字符。如果字符串包含多个字符，则只检查第一个字符。

## 返回值

返回下列值之一。

|     |     |
| --- | --- |
| 0 | 字符串为空。 |
| 1 | 半角空格。 |
| 2 | 半角符号。 |
| 3 | 半角字母或数字，或被指定为单词字符的字符。 |
| 4 | 半角片假名。 |
| 5 | 半角片假名符号。 |
| 6 | 全角空格。 |
| 7 | 全角符号。 |
| 8 | 全角字母或数字。 |
| 9 | 平假名。 |
| 10 | 全角片假名。 |
| 11 | 汉字及其他全角字符。 |
| 12 | 全角假名符号。 |
| 15 | 韩文。 |

## 示例

### \[JavaScript\]

```javascript
alert( editor.GetCharType( "A" ) );  // 3
```

### \[VBScript\]

```vbscript
alert editor.GetCharType( "A" )  ' 3
```

## 版本

支持 EmEditor Professional v19.1 或之后的版本。
