# Item 屬性 (CharacterRanges 集合)

為指定索引檢索 [`CharacterRange` 物件](../character_range/index)。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 參數

`Index`

將項目的索引指定為從零開始的整數。

## 範例

### \[JavaScript\]

以下範例會在輸出列中列出模糊比對視為其他字串的字串。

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

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。
