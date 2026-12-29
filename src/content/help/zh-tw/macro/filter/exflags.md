# ExFlags 屬性 (Filter 物件)

指定以下值的組合。

|     |     |
| --- | --- |
| eeExFindBookmarkedOnly | 僅符合書籤行。此旗標不能與 eeExFindUnbookmarkedOnly 合用。 |
| eeExFindCrLf | 符合換行字元為 CR 和 LF 的行。此旗標必須與 eeExFindMatchNL 合用。 |
| eeExFindCrOnly | 符合換行字元僅是 CR 的行。此旗標必須與 eeExFindMatchNL 合用。 |
| eeExFindFuzzy | 使用模糊比對。 |
| eeExFindLfOnly | 符合換行字元僅是 LF 的行。此旗標必須與 eeExFindMatchNL 合用。 |
| eeExFindLinkFile | 指定 `Value` 屬性是連結檔案的檔案路徑，該連結檔案包含多個用換行字元分隔的搜尋字串。 |
| eeExFindMatchNL | 符合指定的換行字元。此旗標應與 eeExFindCrLf，eeExFindCrOnly，eeExFindLfOnly，和/或 eeExFindNLOthers 合用。 |
| eeExFindNLOthers | 符合沒有換行字元的行。這些行包括檔案的最後一行和很長的行，這些行繼續到下一行而沒有換行字元。此旗標必須與 eeExFindMatchNL 合用。 |
| eeExFindNumberRange | 符合 [數字範圍運算式](../../howto/search/number_range_syntax)。此旗標不能與 eeFindReplaceEscSeq 或 eeFindReplaceRegExp 合用。 |
| eeExFindUnbookmarkedOnly | 僅符合未標示為書籤的行。此旗標不能與 eeExFindBookmarkedOnly 合用。 |
| eeExFilterBegin | 指定一個開始篩選。此旗標不能與 eeExFilterEnd 合用。 |
| eeExFilterEnd | 指定一個結束篩選。此旗標不能與 eeExFilterBegin 合用。 |

### \[JavaScript\]

```javascript
flags = item.ExFlags;
item.ExFlags = flags;
```

### \[VBScript\]

```vbscript
n = item.ExFlags
item.ExFlags = n
```

## 範例

### \[JavaScript\]

以下範例只顯示包含 20 以上數字的行。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "[20,)", true );
fs.Item( 1 ).ExFlags = eeExFindNumberRange;
document.filters = fs;
```

## 版本

支援 EmEditor Professional 19.9 或之後的版本。
