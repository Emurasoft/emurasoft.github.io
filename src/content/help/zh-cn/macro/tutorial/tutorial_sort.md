# 对行进行排序和删除重复的行 (教程)

下面的宏删除重复的行，并将其余的行按 A 到 Z 的顺序排序：

```javascript
document.DeleteDuplicates();
document.Sort( "A+", eeSortIgnoreCase );
```

[`Sort` 方法](../document/sort)的第一个参数由表示排序类型的字母，以及表示顺序的 `+` 或 `-` 组成：

| 值 | 顺序 |
| --- | --- |
| `A+` | 文本，从 A 到 Z |
| `N-` | 数字，从大到小 |
| `D-` | 日期，从新到旧 |
| `L+` | 从最短的行开始 |
| `O-` | 从出现次数最多的行开始 |
| `R` | 随机 |

如果只对所选的行进行排序，请添加 `eeSortSelectionOnly`：

```javascript
document.Sort( "A+", eeSortSelectionOnly );
```

## 对 CSV 文档进行排序

请在字母前面写上列号和 `>`。下面的宏先按第 2 列排序，再按第 3 列的数字排序。第一行是各列的名称，始终位于顶部：

```javascript
document.HeadingLines = 1;
document.Sort( "2>A+,3>N-", 0 );
```

## 先查看重复的行

下面的宏只为重复的行设置书签。你可以先查看这些行，然后用 [**删除书签行**](../../cmd/bookmarks/bookmark_delete) 将其删除：

```javascript
n = document.DeleteDuplicates( "", eeBookmark );
alert( n + " 个重复行" );
```

对于 CSV 文档，请在第一个参数中写上要比较的列，例如 `"1"` 或 `"1,3"`。

## 对一行中的单词进行排序

[`Selection` 对象的 `Sort` 方法](../selection/sort)会拆分所选文本，并对拆分后的各部分进行排序：

```javascript
document.selection.SelectAll();
document.selection.Sort( ", ", "A+", eeRemoveDuplicates );
```

这会将 `cherry, apple, banana, apple` 更改为 `apple, banana, cherry`。

## 另请参阅

- [对行或 CSV 行进行排序](../../howto/edit/edit_sort)
- [删除重复的行](../../howto/edit/edit_duplicates)
