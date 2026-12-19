# setData 方法 (clipboardData 物件)

以指定格式將資料設定到剪貼簿。

### \[JavaScript\]

```javascript
bSuccess = clipboardData.setData( sDataFormat, sData[, iPos] );
```

### \[VBScript\]

```vbscript
bSuccess = clipboardData.setData( sDataFormat, sData[, iPos] )
```

## 參數

`sDataFormat`

指定下列資料格式值之一的字串。

|     |     |
| --- | --- |
| Text | 指定文字格式。 |
| LineText | 指定行文字格式。 |
| BoxText | 指定框文字格式。 |
| Cell | 指定儲存格格式。 |

`sData`

以字串形式指定文字資料。

`iPos`

選用。如果要設定較舊的剪貼簿資料，請指定剪貼簿記錄中的位置。資料會插入到該位置，較舊的資料依次移到下一個位置。如果此參數為零或被省略，則該資料成為目前的資料。

## 範例

### \[JavaScript\]

```javascript
clipboardData.setData("Text", "Hello!");
```

### \[VBScript\]

```vbscript
clipboardData.setData "Text", "Hello!"
```

## 版本

支援 EmEditor 5.00 或之後的版本。
