# clearData 方法 (clipboardData 物件)

從剪貼簿上刪除指定的資料格式，或刪除所有可用的格式。

### \[JavaScript\]

```javascript
clipboardData.clearData( [ sDataFormat, [ iPos ] ] );
```

### \[VBScript\]

```vbscript
clipboardData.clearData [ sDataFormat, [ iPos ] ]
```

## 參數

`sDataFormat`

選用。指定下列資料格式值之一的字串。如果省略，則刪除所有可用的格式。

|     |     |
| --- | --- |
| Text | 刪除所有格式包括文字。 |
| LineText | 刪除行文字格式。 |
| BoxText | 刪除框文字格式。 |

`iPos`

選用。如果要刪除較舊的剪貼簿資料，請指定剪貼簿記錄中的位置。如果此參數為零或被省略，則刪除目前的資料。如果該位置沒有資料，會引發錯誤。

## 範例

### \[JavaScript\]

```javascript
clipboardData.clearData();
```

### \[VBScript\]

```vbscript
clipboardData.clearData
```

## 版本

支援 EmEditor 5.00 或之後的版本。
