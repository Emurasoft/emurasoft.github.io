# AddCharacterRange 方法 (CharacterRanges 集合)

新增模糊比對會視為另一個字串的字元範圍。

### \[JavaScript\]

```javascript
list.AddCharacterRange( nMin, nMax, sProperties, sTreatAs );
```

### \[VBScript\]

```vbscript
list.AddCharacterRange nMin, nMax, sProperties, sTreatAs
```

## 參數

`nMin`

指定範圍的最小字元。該值必須為 0 到 0x10FFFF；如果僅使用 `sProperties`，則為 -1。如果 `nMin` 大於 `nMax`，會發生錯誤。

`nMax`

指定範圍的最大字元。該值必須為 0 到 0x10FFFF；如果僅使用 `sProperties`，則為 -1。

`sProperties`

指定表示 Unicode 指令碼和/或 Unicode 一般類別屬性的字串。

`sTreatAs`

指定用來代替指定範圍的字串。如果指定空字串，則會忽略指定的範圍。

## 範例

### \[JavaScript\]

以下範例會讓模糊比對忽略 U+2010 到 U+2015 的連字號和破折號。

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.AddCharacterRange( 0x2010, 0x2015, "", "" );
fz.CharacterRanges = ranges;
fz.Save();
```

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。
