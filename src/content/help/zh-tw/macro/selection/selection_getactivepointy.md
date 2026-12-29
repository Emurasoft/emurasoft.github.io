# GetActivePointY 方法 (Selection 物件)

返回游標位置處的行號。

### \[JavaScript\]

```javascript
yPos = document.selection.GetActivePointY( nFlags [, iSel ] );
```

### \[VBScript\]

```vbscript
yPos = document.selection.GetActivePointY( nFlags [, iSel ] )
```

## 參數

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eePosView | 返回檢視中的行號。 |
| eePosLogical | 返回邏輯行號，取決於從文件起始位置開始的新行數。 |
| eePosCellLogical | 邏輯坐標中的 CSV 儲存格單位。 |
| eePosCellView | 顯示坐標中的 CSV 儲存格單位。 |

`iSel`

選用。指定選定內容的索引，以 1 為基準。如果指定 0 或省略，會指定標準選擇。如果指定 1 或更大值，則 `nFlags` 參數必須為 eePosLogical。

## 範例

### \[JavaScript\]

以下範例會顯示游標的行號和欄號。

```javascript
y = document.selection.GetActivePointY( eePosLogical );
x = document.selection.GetActivePointX( eePosLogical );
alert( y + ", " + x );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
