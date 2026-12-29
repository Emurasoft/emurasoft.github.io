# CharacterRange オブジェクト

このオブジェクトは、あいまい一致のオプションに登録されている文字範囲または文字列の 1 つを表します。取得するには、[`CharacterRanges` コレクション](../character_ranges/index)を使用します。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`CharRange`](char_range) | オブジェクトが文字範囲 (true) か文字列 (false) かを指定します。 |
| [`Enabled`](enabled) | あいまい一致でこのアイテムを使用するかどうかを指定します。 |
| [`Find`](find) | オブジェクトが文字列の場合に、検索する文字列を指定します。 |
| [`Max`](max) | オブジェクトの文字の最大値を指定します。 |
| [`Min`](min) | オブジェクトの文字の最小値を指定します。 |
| [`Properties`](properties) | オブジェクトの Unicode 用字、Unicode 一般カテゴリを表現する文字列を指定します。 |
| [`TreatAs`](treat_as) | 指定した範囲を置き換える文字列を指定します。空の文字列を指定すると、指定した範囲はあいまい一致で使用するときに無視されます。 |

## 例

### \[JavaScript\]

次の例では、あいまい一致のオプションの最初のアイテムを表示します。

```javascript
ranges = editor.FuzzyOptions.CharacterRanges;
if( ranges.Count > 0 ) {
	item = ranges.Item( 0 );
	if( item.CharRange ) {
		alert( item.Min + "-" + item.Max + " " + item.Properties + " = " + item.TreatAs );
	}
	else {
		alert( item.Find + " = " + item.TreatAs );
	}
}
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
char_range
enabled
find
max
min
properties
treat_as
```
