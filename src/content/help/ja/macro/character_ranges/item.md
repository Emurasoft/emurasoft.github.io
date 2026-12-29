# Item プロパティ (CharacterRanges コレクション)

指定したインデックスの [CharacterRange オブジェクト](../character_range/index) を取得します。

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

アイテムのインデックスを 0 から始まる整数として指定します。

## 例

### \[JavaScript\]

次の例では、あいまい一致で別の文字列とみなす文字列の一覧を、アウトプット バーに表示します。

```javascript
OutputBar.Visible = true;
ranges = editor.FuzzyOptions.CharacterRanges;
for( i = 0; i < ranges.Count; i++ ) {
	item = ranges.Item( i );
	if( !item.CharRange ) {
		OutputBar.writeln( item.Find + " = " + item.TreatAs );
	}
}
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。
