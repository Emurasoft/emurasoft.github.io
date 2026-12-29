# HighlightList コレクション

HighlightList コレクションは [HighlightItem オブジェクトのコレクション](../highlight_item/index) を提供します。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Count`](count) | 一覧の単語の数を取得します。 |
| [`Item`](item) | 指定したインデックスの [HighlightItem オブジェクト](../highlight_item/index) を取得します。 |

## メソッド

| メソッド | 説明 |
| --- | --- |
| [`Add`](add) | 強調表示する単語を追加します。 |
| [`Remove`](remove) | 単語を一覧から削除します。 |

## 例

### \[JavaScript\]

```javascript
list = new Enumerator( document.Config.Highlight.List );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.Name );
}
```

### \[VBScript\]

```vbscript
For Each item In document.Config.Highlight.List
alert item.Name
Next
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
add
count
item
remove
```
