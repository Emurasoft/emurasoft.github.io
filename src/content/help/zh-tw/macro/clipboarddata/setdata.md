# setData 方法 (clipboardData 對象)

以指定格式分配數據到剪貼簿上。

### \[JavaScript\]

```javascript
bSuccess = clipboardData.setData( sDataFormat, sData, iPos );
```

### \[VBScript\]

```vbscript
bSuccess = clipboardData.setData( sDataFormat, sData, iPos )
```

## 參數

`sDataFormat`

指定一個或多個下列數據格式值得字符串。

|     |     |
| --- | --- |
| Text | 指定文本格式。 |
| LineText | 指定行文本格式。 |
| BoxText | 指定框文本格式。 |
| Cell | 指定儲存格格式。 |

`sData`

把文本數據指定為字符串。

`iPos`

可選。指定剪貼簿記錄中的位置如果您想要設置更舊的剪貼簿數據。數據會插入到此位置，較舊的數據會移到下一個位置。如果該值是零或被省略，該數據會成為當前數據。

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

支持 EmEditor 5.00 或之後的版本。
