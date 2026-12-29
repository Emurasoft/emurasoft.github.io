# 行、欄和位置 (教學)

許多方法會使用行號 (`y`) 和欄號 (`x`)。這些編號大多從 1 開始，因此文件的開頭是第 1 行第 1 欄。

此巨集會讀取游標的位置，在文件的頂端插入一行，然後回到原來的文字：

```javascript
x = document.selection.GetActivePointX( eePosLogical );
y = document.selection.GetActivePointY( eePosLogical );
document.selection.StartOfDocument();
document.write( "// Title\r\n" );
document.selection.SetActivePoint( eePosLogical, x, y + 1 );
```

## 位置的種類

第一個參數指定編號的意義：

| 值 | 行 | 欄 |
| --- | --- | --- |
| `eePosLogical` | 檔案中的行號 | 從行首算起的字元數 |
| `eePosView` | 畫面上的行號 | 畫面上的欄 |
| `eePosCellLogical` | 檔案中的行號 | CSV 文件的欄號 |
| `eePosCellView` | 畫面上的行號 | CSV 文件的欄號 |

- 在大多數巨集中，請使用 `eePosLogical`。`GetLine` 使用相同的行號。
- 長行已換行，或篩選隱藏了部分的行時，`eePosView` 的編號會有所不同。Tab 或全形字元在畫面上會占用兩個以上的欄。
- 若要將其中一種位置轉換為另一種，請使用 [`LogicalToView`](../document/logicaltoview) 和 [`ViewToLogical`](../document/viewtological) 方法。

如果 `x` 大於該行的長度，`SetActivePoint` 會將游標移動到行尾。如果該行不存在，游標不會移動。

## 字串中的位置

在 JavaScript 中，字串的第一個字元是 0，但第一欄是 1。若要將 `indexOf` 的結果當作欄使用，請加上 1：

```javascript
y = document.selection.GetActivePointY( eePosLogical );
n = document.GetLine( y ).indexOf( "TODO" );
if( n != -1 ) {
	document.selection.SetActivePoint( eePosLogical, n + 1, y );
	document.selection.SetActivePoint( eePosLogical, n + 5, y, true );
}
```

無論在字串中，或在 `eePosLogical` 中，表情符號和部分罕用字元都會占用兩個位置。

## 從 0 開始的編號

下列編號從 0 開始：

- [`Matches`](../matches/item) 和 [`CharacterRanges`](../character_ranges/item) 的索引
- `Match` 物件的 [`FirstIndex`](../match/first_index)
- `Document` 物件的 [`NarrowingTop`](../document/narrowing_top)

其他集合（例如 `editor.Documents` 和 `document.filters`）的索引從 1 開始。
