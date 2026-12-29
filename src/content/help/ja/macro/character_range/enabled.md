# Enabled プロパティ (CharacterRange オブジェクト)

あいまい一致でこのアイテムを使用するかどうかを指定します。

### \[JavaScript\]

```javascript
b = item.Enabled;
item.Enabled = b;
```

### \[VBScript\]

```vbscript
b = item.Enabled
item.Enabled = b
```

## 例

### \[JavaScript\]

次の例では、あいまい一致のオプションの最後のアイテムを、一覧に残したまま、オフにします。

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
if( ranges.Count > 0 ) {
	ranges.Item( ranges.Count - 1 ).Enabled = false;
	fz.CharacterRanges = ranges;
	fz.Save();
}
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。
