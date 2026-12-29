# GetAnchorPointX 方法 (Selection 物件)

返回選定內容原點的欄號。

### \[JavaScript\]

```javascript
xPos = document.selection.GetAnchorPointX( nFlags );
```

### \[VBScript\]

```vbscript
xPos = document.selection.GetAnchorPointX( nFlags )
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

## 範例

### \[JavaScript\]

以下範例會顯示選取範圍的開始和結束位置。原點是您開始選取的位置。

```javascript
s = document.selection;
alert( "From " + s.GetAnchorPointX( eePosLogical ) + " to " + s.GetActivePointX( eePosLogical ) );
```

## 版本

支援 EmEditor 4.03 或之後的版本。
