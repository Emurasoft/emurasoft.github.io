# Flags Property (FuzzyOptions Object)

Sets or retrieves flags.

The value must be zero or a combination of the following values.

|     |     |
| --- | --- |
| eeFuzzyIgnoreCombining | combining characters, such as diacritics, dakuten, and handakuten, are ignored. |
| eeFuzzyIgnoreEmoji | emoji sequences are ignored. |
| eeFuzzyIgnoreKanaSize | the difference between small and large kana characters is ignored. |
| eeFuzzyIgnoreKanaType | the difference between Hiragana and Katakana characters is ignored. |
| eeFuzzyIgnoreVS | Variation Selectors are ignored. |
| eeFuzzyMatchSimilar | similar strings are matched, within the limits of the [Percent](percent) and [MaxEditDistance](max_edit_distance) properties. This flag is set by default. |
| eeFuzzyIgnoreWidth | the difference between half-width and full-width characters is ignored. The full-width form is a formatting distinction used in Chinese and Japanese scripts. |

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

## Version

Supported on EmEditor Professional Version 22.0 or later.
