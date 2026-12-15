# GetLine 方法 (Document 对象)

检索指定行上的文本。

### \[JavaScript\]

```javascript
str = document.GetLine( yLine [, nFlags ] );
```

### \[VBScript\]

```vbscript
str = document.GetLine( yLine [, nFlags ] )
```

## 参数

`yLine`

指定要检索的文本的行号（从 1 开始）。

`nFlags`

可选项。你能指定一个下列值的组合。如果你不指定任何值，EmEditor 会默认指定不带换行符的逻辑坐标。

|     |     |
| --- | --- |
| eeGetLineView | 指定显示坐标。 |
| eeGetLineWithNewLines | 在文本中添加换行符。 |

## 版本

支持 EmEditor 7.00 或之后的版本。
