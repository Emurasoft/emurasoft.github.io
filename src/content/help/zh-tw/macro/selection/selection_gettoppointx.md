# GetTopPointX 方法 (Selection 物件)

返回選定內容頂部的欄號。

### \[JavaScript\]

```javascript
xPos = document.selection.GetTopPointX( nFlags [, iSel ] );
```

### \[VBScript\]

```vbscript
xPos = document.selection.GetTopPointX( nFlags [, iSel ] )
```

## 參數

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eePosView | 返回欄位置。 |
| eePosLogical | 從先前的新行 (或如果是第一行的話，就是文件的開頭) 返回字元數。 |
| eePosLogicalA | 與 eePosLogical 相同，但把一個全形字元計為 2。 |
| eePosCell | CSV 儲存格單位。 |

`iSel`

選用。指定選定內容的索引，以 1 為基準。如果 0 被指定或省略，會指定標準選擇。如果指定 1 或更大值，則 `nFlags` 參數必須為 eePosLogical。

## 範例

### \[JavaScript\]

以下範例會在選取的文字前後插入「[」和「]」。由於先插入開頭的字元會移動該行其餘的部分，因此先處理結尾。

```javascript
s = document.selection;
x1 = s.GetTopPointX( eePosLogical );
y1 = s.GetTopPointY( eePosLogical );
x2 = s.GetBottomPointX( eePosLogical );
y2 = s.GetBottomPointY( eePosLogical );
s.SetActivePoint( eePosLogical, x2, y2 );
document.write( "]" );
s.SetActivePoint( eePosLogical, x1, y1 );
document.write( "[" );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
