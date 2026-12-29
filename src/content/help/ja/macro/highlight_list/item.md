# Item プロパティ (HighlightList コレクション)

指定したインデックスの [HighlightItem オブジェクト](../highlight_item/index) を取得します。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## パラメーター

`Index`

アイテムのインデックスを 1 から始まる整数として、またはアイテムの名前を文字列 (大文字と小文字を区別しない) として指定します。

## 例

### \[JavaScript\]

次の例では、「TODO」の色の番号を表示します。

```javascript
alert( document.Config.Highlight.List.Item( "TODO" ).Color );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
