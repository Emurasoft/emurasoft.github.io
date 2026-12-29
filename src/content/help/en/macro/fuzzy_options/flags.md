# Flags Property (FuzzyOptions Object)

Sets or retrieves the options of the fuzzy search.

The value must be zero or a combination of the following values.

|     |     |
| --- | --- |
| eeFuzzyIgnoreCombining | Combining characters, such as diacritics, dakuten, and handakuten, are ignored. |
| eeFuzzyIgnoreEmoji | Emoji sequences are ignored. |
| eeFuzzyIgnoreKanaSize | The difference between small and large kana characters is ignored. |
| eeFuzzyIgnoreKanaType | The difference between Hiragana and Katakana characters is ignored. |
| eeFuzzyIgnoreVS | Variation Selectors are ignored. |
| eeFuzzyMatchSimilar | Similar strings are matched, within the limits of the [Percent](percent) and [MaxEditDistance](max_edit_distance) properties. This flag is set by default. |
| eeFuzzyIgnoreWidth | The difference between half-width and full-width characters is ignored. The full-width form is a formatting distinction used in Chinese and Japanese scripts. |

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

## Examples

### \[JavaScript\]

The following example makes the fuzzy search ignore accents and other marks.

```javascript
fz = editor.FuzzyOptions;
fz.Flags = fz.Flags | eeFuzzyIgnoreCombining;
fz.Save();
```

## Version

Supported on EmEditor Professional Version 22.0 or later.
