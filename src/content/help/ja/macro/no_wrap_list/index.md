# NoWrapList コレクション

NoWrapList コレクションは [NoWrapItem オブジェクト](../no_wrap_item/index) のコレクションを提供します。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Count`](count) | 一覧の単語の数を取得します。 |
| [`Item`](item) | 指定したインデックスの [NoWrapItem オブジェクト](../no_wrap_item/index) を取得します。 |

## メソッド

| メソッド | 説明 |
| --- | --- |
| [`Add`](add) | 行末で分割しない単語を追加します。 |
| [`Remove`](remove) | 単語を一覧から削除します。 |

## 例

### \[JavaScript\]

```javascript
list = new Enumerator( document.Config.NoWrap.List );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.Name );
}
```

### \[VBScript\]

```vbscript
For Each item In document.Config.NoWrap.List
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
