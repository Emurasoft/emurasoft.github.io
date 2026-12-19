# AutoFill 方法 (Document 對象)

對 CSV 文件執行自動填滿或快速填入操作。

### \[JavaScript\]

```javascript
nResults = document.AutoFill( xSrcCellStart, ySrcCellStart, xSrcCellEnd, ySrcCellEnd, xDestCellStart, yDestCellStart, xDestCellEnd, yDestCellEnd, nFlags, nIncrement );
```

### \[VBScript\]

```vbscript
nResults = document.AutoFill( xSrcCellStart, ySrcCellStart, xSrcCellEnd, ySrcCellEnd, xDestCellStart, yDestCellStart, xDestCellEnd, yDestCellEnd, nFlags, nIncrement )
```

## 參數

`xSrcCellStart`

指定源儲存格起始位置的欄號。

`ySrcCellStart`

指定源儲存格起始位置的行號。

`xSrcCellEnd`

指定源儲存格結束位置的欄號。

`ySrcCellEnd`

指定源儲存格結束位置的行號。

`xDestCellStart`

指定目標儲存格起始位置的欄號。

`yDestCellStart`

指定目標儲存格起始位置的行號。

`xDestCellEnd`

指定目標儲存格結束位置的欄號。

`yDestCellEnd`

指定目標儲存格結束位置的行號。

`nFlags`

指定一個下列值的組合。如果省略，將會自動指定 `eeFillDefault`。

|     |     |
| --- | --- |
| eeFillDefault | EmEditor 決定填充到目標儲存格的值。 |
| eeFillCopy | 將源範圍中的值複製到目標範圍，必要時重複。 |
| eeFillSeries | 將源範圍中的值作為一數列延伸到目標範圍。 |
| eeFlashFill | 執行快速填入操作，即根據偵測到的模式將源範圍內的值延伸到目標範圍。該旗標僅適用於垂直方向。 |
| eeFillDontOverwrite | 自動填滿操作不會覆寫目標範圍中的現有儲存格。不能與 eeFlashFill 結合使用。 |
| eeFillRepeat | 自動填滿操作將在非空儲存格上重複顯示新的值。不能與 eeFlashFill 結合使用。 |
| eeFillExpandSelection | 在自動填滿操作之後選取目標儲存格。 |

`nIncrement`

如果源範圍只指定了一個儲存格，並且 `eeFillSeries` 被指定為 `nFlags` 的參數，那麼可以在這指定數列的增量數。如果省略，將指定 1。

## 返回值

如果方法成功，返回值可以是下列值的組合。返回值為 0 意味著方法無法偵測到模式，因此無法完成自動填滿或快速填入操作。如果方法失敗，會引發錯誤。

|     |     |
| --- | --- |
| eeFillCopy | 將源範圍中的值複製到目標範圍，必要時重複。 |
| eeFillSeries | 將源範圍中的值作為一數列延伸到目標範圍。 |
| eeFlashFill | 執行快速填入操作，即根據偵測到的模式將源範圍內的值延伸到目標範圍。該旗標僅適用於垂直方向。 |

## 範例

### \[JavaScript\]

```javascript
nResults = document.AutoFill( 1, 1, 2, 3, 1, 1, 5, 3, eeFillSeries | eeFillDontOverwrite );
if( nResults != 0 ) {
alert( "Success" );
}
```

### \[VBScript\]

```vbscript
nResults = document.AutoFill( 1, 1, 2, 3, 1, 1, 5, 3, eeFillSeries Or eeFillDontOverwrite )
If nResults <> 0 Then
alert "Success"
End If
```

## 版本

支援 EmEditor 17.5 或之後的版本。
