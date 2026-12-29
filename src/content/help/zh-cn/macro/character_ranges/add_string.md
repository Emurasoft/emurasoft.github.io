# AddString 方法 (CharacterRanges 集合)

添加一个字符串，使模糊匹配将其视为另一个字符串。

### \[JavaScript\]

```javascript
list.AddString( sFind, sTreatAs );
```

### \[VBScript\]

```vbscript
list.AddString sFind, sTreatAs
```

## 参数

`sFind`

指定要搜索的字符串。此字符串不能为空。

`sTreatAs`

指定用来代替搜索字符串的字符串。如果指定空字符串，则会忽略搜索字符串。

## 示例

### \[JavaScript\]

下面的示例使模糊匹配将 "&" 和 "and" 视为相同。

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.AddString( "&", "and" );
fz.CharacterRanges = ranges;
fz.Save();
```

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。
