# SetActivePoint 方法 (Selection 物件)

設定游標位置。

### \[JavaScript\]

```javascript
document.selection.SetActivePoint( nFlags, xPos, yPos [, bExtend [, iSel ] ] );
```

### \[VBScript\]

```vbscript
document.selection.SetActivePoint nFlags, xPos, yPos [, bExtend [, iSel ] ]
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

指定游標位置的欄號。

`yPos`

指定游標位置的行號。

`bExtend`

選用。決定是否要延伸目前的選區。如果 `bExtend` 是
true，那麼選區的活動端會移動到要延伸的地方，而定位端則保留在它原來的位置。不然，兩端都被移動到指定的位置。

`iSel`

選用。指定選定內容的索引，以 1 為基準。如果 0 被指定或省略，會指定標準選擇。如果指定 1 或更大值，則 `nFlags` 參數必須為 eePosLogical。

## 備註

如果 `xPos` 大於該行的長度，游標會移動到行尾。如果該行不存在，游標不會移動。

## 範例

### \[JavaScript\]

以下範例會將游標移動到第 3 行的開頭。

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 3 );
```

以下範例會從第 2 行的開頭選取到第 4 行的開頭。

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 2 );
document.selection.SetActivePoint( eePosLogical, 1, 4, true );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
