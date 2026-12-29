# Flags 屬性 (Regex 物件)

設定或檢索搜尋旗標。[`IgnoreCase`](ignore_case) 和 [`OnlyWord`](only_word) 屬性會變更此值中的 eeFindReplaceCase 和 eeFindReplaceOnlyWord 旗標。

### \[JavaScript\]

```javascript
n = reg.Flags;
reg.Flags = n;
```

### \[VBScript\]

```vbscript
n = reg.Flags
reg.Flags = n
```

## 範例

### \[JavaScript\]

以下範例只會找到完整的單字，並區分大小寫。

```javascript
re = editor.regex;
re.Flags = eeFindReplaceRegExp | eeFindReplaceCase | eeFindReplaceOnlyWord;
re.Pattern = "IT";
alert( re.Find( "it ITEM IT" ).Item( 0 ).FirstIndex );
```

## 版本

支援 EmEditor Professional Version 26.1 或之後的版本。
