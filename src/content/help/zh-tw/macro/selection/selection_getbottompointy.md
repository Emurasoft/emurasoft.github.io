# GetBottomPointY 方法 (Selection 物件)

返回選定內容底部的行號。

### \[JavaScript\]

```javascript
yPos = document.selection.GetBottomPointY( nFlags [, iSel ] );
```

### \[VBScript\]

```vbscript
yPos = document.selection.GetBottomPointY( nFlags [, iSel ] )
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

選用。指定選定內容的索引，以 1 為基準。如果 0 被指定或省略，會指定標準選擇。如果指定 1 或更大值，則 `nFlags` 參數必須為 eePosLogical。

## 範例

### \[JavaScript\]

以下範例會移至選取範圍的下一行。

```javascript
y = document.selection.GetBottomPointY( eePosLogical );
document.selection.SetActivePoint( eePosLogical, 1, y + 1 );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
