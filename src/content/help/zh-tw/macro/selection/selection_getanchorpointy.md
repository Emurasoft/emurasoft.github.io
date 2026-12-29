# GetAnchorPointY 方法 (Selection 物件)

返回選定內容原點的行號。

### \[JavaScript\]

```javascript
yPos = document.selection.GetAnchorPointY( nFlags );
```

### \[VBScript\]

```vbscript
yPos = document.selection.GetAnchorPointY( nFlags )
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

## 範例

### \[JavaScript\]

以下範例會顯示選取的行數。

```javascript
s = document.selection;
n = Math.abs( s.GetActivePointY( eePosLogical ) - s.GetAnchorPointY( eePosLogical ) ) + 1;
alert( n );
```

## 版本

支援 EmEditor 4.03 或之後的版本。
