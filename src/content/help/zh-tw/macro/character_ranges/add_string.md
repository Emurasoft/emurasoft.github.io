# AddString 方法 (CharacterRanges 集合)

新增模糊比對會視為另一個字串的字串。

### \[JavaScript\]

```javascript
list.AddString( sFind, sTreatAs );
```

### \[VBScript\]

```vbscript
list.AddString sFind, sTreatAs
```

## 參數

`sFind`

指定要搜尋的字串。此字串不能為空。

`sTreatAs`

指定用來代替搜尋字串的字串。如果指定空字串，則會忽略搜尋字串。

## 範例

### \[JavaScript\]

以下範例會讓模糊比對將「&」和「and」視為相同。

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.AddString( "&", "and" );
fz.CharacterRanges = ranges;
fz.Save();
```

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。
