# Filters コレクション

Filters コレクションは、 [Filter オブジェクト](../filter/index) のコレクションを提供します。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Count`](count) | アイテムの数を取得します。 |
| [`Item`](item) | 指定したインデックスの [Filter オブジェクト](../filter/index) を取得します。 |
| [`VisibleLinesAbove`](visible_lines_above) | 一致した行の上に表示する行数を指定します。 |
| [`VisibleLinesBelow`](visible_lines_below) | 一致した行の下に表示する行数を指定します。 |

## メソッド

| メソッド | 説明 |
| --- | --- |
| [`Add`](add) | フィルターを一覧の最後に追加します。 |
| [`AddFind`](add_find) | 検索する文字列を追加します。このコレクションは、`BatchFind` メソッドまたは `BatchFindInFiles` メソッドで使用します。 |
| [`AddReplace`](add_replace) | 検索する文字列と置換後の文字列の組を追加します。このコレクションは、`BatchReplace` メソッドまたは `BatchReplaceInFiles` メソッドで使用します。 |
| [`Clear`](clear) | コレクションのすべてのアイテムを削除します。 |
| [`Export`](export) | コレクションを TSV ファイルにエクスポートします。 |
| [`Import`](import) | TSV ファイルをコレクションにインポートします。 |
| [`Remove`](remove) | フィルターを一覧から削除します。 |

## 例

### \[JavaScript\]

```javascript
list = new Enumerator( document.filters );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.Value );
}
```

### \[VBScript\]

```vbscript
For Each item In document.filters
alert item.Value
Next
```

## バージョン

EmEditor Professional Version 16.0 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
add
add_find
add_replace
clear
count
export
import
item
remove
visible_lines_above
visible_lines_below
```
