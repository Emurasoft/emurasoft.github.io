# clearData 方法 (clipboardData 对象)

从剪贴板上删除指定的数据格式，或删除所有可用的格式。

### \[JavaScript\]

```javascript
clipboardData.clearData( [ sDataFormat, [ iPos ] ] );
```

### \[VBScript\]

```vbscript
clipboardData.clearData [ sDataFormat, [ iPos ] ]
```

## 参数

`sDataFormat`

可选。指定下列数据格式值之一的字符串。如果省略，则删除所有可用的格式。

|     |     |
| --- | --- |
| Text | 删除所有格式包括文本。 |
| LineText | 删除行文本格式。 |
| BoxText | 删除框文本格式。 |

`iPos`

可选。如果要删除较旧的剪贴板数据，请指定剪贴板记录中的位置。如果此参数为零或被省略，则删除当前数据。如果该位置不存在数据，则会引发错误。

## 示例

### \[JavaScript\]

```javascript
clipboardData.clearData();
```

### \[VBScript\]

```vbscript
clipboardData.clearData
```

## 版本

支持 EmEditor 5.00 或之后的版本。
