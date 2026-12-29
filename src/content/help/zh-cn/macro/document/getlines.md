# GetLines 方法 (Document 对象)

检索文档中的行数。

### \[JavaScript\]

```javascript
nLines = document.GetLines( [ nFlags ] );
```

### \[VBScript\]

```vbscript
nLines = document.GetLines( [ nFlags ] )
```

## 参数

`nFlags`

可选项。你能指定下列值。如果你没有指定任何值，EmEditor 会默认指定逻辑坐标。

|     |     |
| --- | --- |
| eeGetLineView | 指定显示坐标。 |

## 示例

### \[JavaScript\]

下面的示例显示行数，以及长行换行显示时屏幕上的行数。

```javascript
alert( document.GetLines() + ", " + document.GetLines( eeGetLineView ) );
```

## 版本

支持 EmEditor 7.00 或之后的版本。
