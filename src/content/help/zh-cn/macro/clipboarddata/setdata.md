# setData 方法 (clipboardData 对象)

以指定格式将数据设置到剪贴板。

### \[JavaScript\]

```javascript
bSuccess = clipboardData.setData( sDataFormat, sData[, iPos] );
```

### \[VBScript\]

```vbscript
bSuccess = clipboardData.setData( sDataFormat, sData[, iPos] )
```

## 参数

`sDataFormat`

指定下列数据格式值之一的字符串。

|     |     |
| --- | --- |
| Text | 指定文本格式。 |
| LineText | 指定行文本格式。 |
| BoxText | 指定框文本格式。 |
| Cell | 指定单元格格式。 |

`sData`

以字符串形式指定文本数据。

`iPos`

可选。如果要设置较旧的剪贴板数据，请指定剪贴板记录中的位置。数据会插入到该位置，较旧的数据依次移到下一个位置。如果此参数为零或被省略，则该数据成为当前数据。

## 示例

### \[JavaScript\]

```javascript
clipboardData.setData("Text", "Hello!");
```

### \[VBScript\]

```vbscript
clipboardData.setData "Text", "Hello!"
```

## 版本

支持 EmEditor 5.00 或之后的版本。
