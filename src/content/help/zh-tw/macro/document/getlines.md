# GetLines 方法 (Document 物件)

檢索文件中的行數。

### \[JavaScript\]

```javascript
nLines = document.GetLines( [ nFlags ] );
```

### \[VBScript\]

```vbscript
nLines = document.GetLines( [ nFlags ] )
```

## 參數

`nFlags`

可選項。您能指定下列值。如果您沒有指定任何值，EmEditor 會預設指定邏輯坐標。

|     |     |
| --- | --- |
| eeGetLineView | 指定顯示坐標。 |

## 範例

### \[JavaScript\]

以下範例會顯示行數，以及長行換行時畫面上的行數。

```javascript
alert( document.GetLines() + ", " + document.GetLines( eeGetLineView ) );
```

## 版本

支援 EmEditor 7.00 或之後的版本。
