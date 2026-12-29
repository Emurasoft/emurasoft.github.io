# 行を並べ替える、重複行を削除する (チュートリアル)

次のマクロは、重複行を削除し、すべての行を A から Z の順に並べ替えます。

```javascript
document.DeleteDuplicates();
document.Sort( "A+", eeSortIgnoreCase );
```

[`Sort` メソッド](../document/sort)の最初のパラメーターには、並べ替えの種類を表す文字と、順序を表す `+` または `-` を指定します。

| 値 | 順序 |
| --- | --- |
| `A+` | 文字列、A から Z の順 |
| `N-` | 数値、大きい順 |
| `D-` | 日付、新しい順 |
| `L+` | 行の長さ、短い順 |
| `O-` | 行の出現回数、多い順 |
| `R` | ランダム |

選択した行だけを並べ替えるには、`eeSortSelectionOnly` を指定します。

```javascript
document.Sort( "A+", eeSortSelectionOnly );
```

## CSV 文書を並べ替えるには

種類を表す文字の前に、列番号と `>` を書きます。次のマクロは、2 列目で並べ替え、2 列目が同じ行は 3 列目の数値で並べ替えます。列の名前が書かれた最初の行は、一番上に残ります。

```javascript
document.HeadingLines = 1;
document.Sort( "2>A+,3>N-", 0 );
```

## 削除する前に重複行を確認するには

次のマクロは、重複行を削除せずに、ブックマークを設定します。内容を確認してから、[\[ブックマークされた行を削除\]](../../cmd/bookmarks/bookmark_delete) で削除できます。

```javascript
n = document.DeleteDuplicates( "", eeBookmark );
alert( "重複行: " + n + " 行" );
```

CSV 文書の場合は、最初のパラメーターに、`"1"` や `"1,3"` のように、比較する列を指定します。

## 1 行の中の単語を並べ替えるには

[`Selection` オブジェクトの `Sort` メソッド](../selection/sort)は、選択した文字列を分割し、分割した部分を並べ替えます。

```javascript
document.selection.SelectAll();
document.selection.Sort( ", ", "A+", eeRemoveDuplicates );
```

このマクロは、`cherry, apple, banana, apple` を `apple, banana, cherry` に変更します。

## 関連項目

- [行や CSV の行を並べ替えるには](../../howto/edit/edit_sort)
- [重複する行を削除するには](../../howto/edit/edit_duplicates)
