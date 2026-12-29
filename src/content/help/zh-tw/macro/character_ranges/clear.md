# Clear 方法 (CharacterRanges 集合)

刪除集合中的所有項目。

### \[JavaScript\]

```javascript
list.Clear();
```

### \[VBScript\]

```vbscript
list.Clear
```

## 範例

### \[JavaScript\]

以下範例會移除所有項目，然後只新增一個項目。

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.Clear();
ranges.AddString( "&", "and" );
fz.CharacterRanges = ranges;
fz.Save();
```

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。
