# DeleteDuplicates 方法 (Document 物件)

刪除重複行，或把重複行設為書籤。

### \[JavaScript\]

```javascript
nCount = document.DeleteDuplicates( [ strColumns, [ flags ] ] );
```

### \[VBScript\]

```vbscript
nCount = document.DeleteDuplicates( [ strColumns, [ flags ] ] )
```

## 參數

`strColumns`

指定一個字串，如果使用中的文件是 CSV 文件，則包含以逗號分隔的、基於 1 的欄的索引。例如，"1,3,5" 表示第 1 欄，第 3 欄和第 5 欄。刪除或設重複行為書籤時，將檢查指定的欄。 如果字串為空，則檢查整個行。如果使用中的文件不是 CSV 文件，則此值必須為空。 如果省略，則檢查整行。

`flags`

指定下列值的組合。如果省略，則不指定旗標。

|     |     |
| --- | --- |
| eeAdjacentOnly | 僅檢查相鄰兩行。這個旗標在文件已排序後才可用。 |
| eeBookmark | 把重複行設為書籤。如果沒有指定該旗標，會刪除重複的行。 |
| eeIgnoreEmptyCells | 在 CSV 文件中搜尋重複行時忽略所有空儲存格。 |
| eeIgnoreEmptyLines | 在刪除或設複製行為書籤時，忽略空行。 |
| eeIncludeAll | 刪除或把每次重複的所有行設為書籤。 |
| eeSortIgnoreCase | 忽略大小寫。 |
| eeSortInspectSelOnly | 當存在垂直選取或多重選取時，僅檢查選取的字串。如果指定了 strColumns 參數，則忽略此旗標。 |
| eeSortSelectionOnly | 僅檢查選取的部分。 |

## 返回值

返回值是找到的重複的行的數目。

## 範例

### \[JavaScript\]

以下範例會刪除重複行，並顯示重複行的數目。

```javascript
nCount = document.DeleteDuplicates();
alert( nCount + " duplicate lines" );
```

以下範例只比較 CSV 文件的第 1 欄，並在重複行上設定書籤，而不刪除這些行。

```javascript
nCount = document.DeleteDuplicates( "1", eeBookmark );
```

## 版本

支援 EmEditor Professional 16.4 或之後的版本。
