# Flags プロパティ (FuzzyOptions オブジェクト)

あいまい一致のオプションを設定または取得します。

この値は、0 または以下の値の組み合わせになります。

|     |     |
| --- | --- |
| eeFuzzyIgnoreCombining | 発音区分符号、濁点、半濁点などの前進を伴わない結合文字を区別しません。 |
| eeFuzzyIgnoreEmoji | 絵文字シーケンスの違いは無視されます。 |
| eeFuzzyIgnoreKanaSize | 仮名の大小は無視されます。 |
| eeFuzzyIgnoreKanaType | ひらがなとカタカナの違いを無視します。 |
| eeFuzzyIgnoreVS | 異字体セレクターは無視されます。 |
| eeFuzzyMatchSimilar | 類似した文字列が、[Percent](percent) および [MaxEditDistance](max_edit_distance) プロパティの制限内で一致します。このフラグは既定で設定されています。 |
| eeFuzzyIgnoreWidth | 半角文字と全角文字の違いは無視されます。 |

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

## 例

### \[JavaScript\]

次の例では、あいまい一致でアクセント記号などの記号の有無を区別しないように設定します。

```javascript
fz = editor.FuzzyOptions;
fz.Flags = fz.Flags | eeFuzzyIgnoreCombining;
fz.Save();
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。
