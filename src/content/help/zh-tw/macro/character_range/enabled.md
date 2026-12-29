# Enabled 屬性 (CharacterRange 物件)

指定模糊比對是否使用此項目。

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

## 範例

### \[JavaScript\]

以下範例會關閉模糊比對選項的最後一個項目，但將其保留在清單中。

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
if( ranges.Count > 0 ) {
	ranges.Item( ranges.Count - 1 ).Enabled = false;
	fz.CharacterRanges = ranges;
	fz.Save();
}
```

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。
