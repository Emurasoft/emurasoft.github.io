# GetActivePointX 方法 (Selection 物件)

返回游標位置處的欄號。

### \[JavaScript\]

```javascript
xPos = document.selection.GetActivePointX( nFlags [, iSel ] );
```

### \[VBScript\]

```vbscript
xPos = document.selection.GetActivePointX( nFlags [, iSel ] )
```

## 參數

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eePosView | 返回欄位置。 |
| eePosLogical | 從先前的新行 (或如果是第一行的話，就是文件的開頭) 返回字元數。 |
| eePosLogicalA | 與 eePosLogical 相同，但把一個全形字元計為 2。 |
| eePosCell | CSV 儲存格單位 |

`iSel`

選用。指定選定內容的索引，以 1 為基準。如果指定 0 或省略，會指定標準選擇。如果指定 1 或更大值，則 `nFlags` 參數必須為 eePosLogical。

## 範例

### \[JavaScript\]

以下範例會顯示游標的位置。

```javascript
x = document.selection.GetActivePointX( eePosLogical );
y = document.selection.GetActivePointY( eePosLogical );
alert( "Line " + y + ", Column " + x );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
