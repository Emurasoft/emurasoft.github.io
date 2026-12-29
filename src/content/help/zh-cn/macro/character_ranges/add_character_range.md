# AddCharacterRange 方法 (CharacterRanges 集合)

添加一个字符范围，使模糊匹配将其视为另一个字符串。

### \[JavaScript\]

```javascript
list.AddCharacterRange( nMin, nMax, sProperties, sTreatAs );
```

### \[VBScript\]

```vbscript
list.AddCharacterRange nMin, nMax, sProperties, sTreatAs
```

## 参数

`nMin`

指定范围的最小字符。该值必须为 0 到 0x10FFFF；如果仅使用 `sProperties`，则为 -1。如果 `nMin` 大于 `nMax`，则会发生错误。

`nMax`

指定范围的最大字符。该值必须为 0 到 0x10FFFF；如果仅使用 `sProperties`，则为 -1。

`sProperties`

指定表示 Unicode 脚本和/或 Unicode 一般类别属性的字符串。

`sTreatAs`

指定用来代替指定范围的字符串。如果指定空字符串，则会忽略指定的范围。

## 示例

### \[JavaScript\]

下面的示例使模糊匹配忽略 U+2010 到 U+2015 的连字符和破折号。

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.AddCharacterRange( 0x2010, 0x2015, "", "" );
fz.CharacterRanges = ranges;
fz.Save();
```

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。
