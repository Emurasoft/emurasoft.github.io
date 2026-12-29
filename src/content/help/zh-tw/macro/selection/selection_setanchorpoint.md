# SetAnchorPoint 方法 (Selection 物件)

設定選定內容的原點。

### \[JavaScript\]

```javascript
document.selection.SetAnchorPoint( nFlags, xPos, yPos );
```

### \[VBScript\]

```vbscript
document.selection.SetAnchorPoint nFlags, xPos, yPos
```

## 參數

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eePosView | 按檢視中的欄位置以及行號指定。 |
| eePosLogical | 按從先前的新行 (或如果是第一行的話，就是文件的開頭) 計起的字元和行數。 |
| eePosLogicalA | 與 eePosLogical 相同，但把一個全形字元計為 2。 |
| eePosCellLogical | 邏輯坐標中的 CSV 儲存格單位。 |
| eePosCellView | 顯示坐標中的 CSV 儲存格單位。 |

`xPos`

指定選定內容原點的欄號。

`yPos`

指定選定內容原點的行號。

## 範例

### \[JavaScript\]

以下範例會選取從第 1 行開頭到第 3 行開頭的文字。

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 3 );
document.selection.SetAnchorPoint( eePosLogical, 1, 1 );
```

## 版本

支援 EmEditor 4.03 或之後的版本。
