# 排序行和刪除重複行 (教學)

此巨集會刪除重複行，並將其餘的行從 A 到 Z 排序：

```javascript
document.DeleteDuplicates();
document.Sort( "A+", eeSortIgnoreCase );
```

[`Sort` 方法](../document/sort)的第一個參數由表示排序種類的字母，以及表示順序的 `+` 或 `-` 組成：

| 值 | 順序 |
| --- | --- |
| `A+` | 文字，從 A 到 Z |
| `N-` | 數字，由大到小 |
| `D-` | 日期，由新到舊 |
| `L+` | 由最短的行開始 |
| `O-` | 由出現次數最多的行開始 |
| `R` | 隨機 |

若只要排序選取的行，請加上 `eeSortSelectionOnly`：

```javascript
document.Sort( "A+", eeSortSelectionOnly );
```

## 排序 CSV 文件

請在字母前面寫上欄號和 `>`。此巨集會先依第 2 欄排序，再依第 3 欄的數字排序。第一行是欄的名稱，會保持在頂端：

```javascript
document.HeadingLines = 1;
document.Sort( "2>A+,3>N-", 0 );
```

## 先查看重複行

此巨集只會在重複行上設定書籤。您可以先查看這些行，再使用 [**刪除書籤標示行**](../../cmd/bookmarks/bookmark_delete) 將其刪除：

```javascript
n = document.DeleteDuplicates( "", eeBookmark );
alert( n + " 個重複行" );
```

如果是 CSV 文件，請在第一個參數中寫上要比較的欄，例如 `"1"` 或 `"1,3"`。

## 排序一行中的單字

[`Selection` 物件的 `Sort` 方法](../selection/sort)會分割選取的文字，並排序各個部分：

```javascript
document.selection.SelectAll();
document.selection.Sort( ", ", "A+", eeRemoveDuplicates );
```

這樣會將 `cherry, apple, banana, apple` 變更為 `apple, banana, cherry`。

## 另請參閱

- [排序行或 CSV 列](../../howto/edit/edit_sort)
- [刪除重複的行](../../howto/edit/edit_duplicates)
