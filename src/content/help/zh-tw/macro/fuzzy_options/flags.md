# Flags 屬性 (FuzzyOptions 物件)

設定或檢索模糊比對的選項。

該值必須為零或以下值的組合。

|     |     |
| --- | --- |
| eeFuzzyIgnoreCombining | 忽略組合字元，例如讀音符號、dakuten（日文中的濁點）和 handakuten（日文中的半濁點）。 |
| eeFuzzyIgnoreEmoji | 忽略表情符號（emoji）序列。 |
| eeFuzzyIgnoreKanaSize | 忽略大假名和小假名之間的區別。 |
| eeFuzzyIgnoreKanaType | 忽略平假名與片假名字元之間的區別。 |
| eeFuzzyIgnoreVS | 忽略 Variation Selector。 |
| eeFuzzyMatchSimilar | 在 [Percent](percent) 和 [MaxEditDistance](max_edit_distance) 屬性的限制內符合相似的字串。此旗標預設為已設定。 |
| eeFuzzyIgnoreWidth | 忽略半形和全形字元的區別。全形形式是中文和日文指令碼中使用的獨特格式。 |

### \[JavaScript\]

```javascript
n = obj.Flags;
obj.Flags = n;
```

### \[VBScript\]

```vbscript
n = obj.Flags
obj.Flags = n
```

## 範例

### \[JavaScript\]

以下範例會讓模糊比對忽略重音符號和其他附加符號。

```javascript
fz = editor.FuzzyOptions;
fz.Flags = fz.Flags | eeFuzzyIgnoreCombining;
fz.Save();
```

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。
