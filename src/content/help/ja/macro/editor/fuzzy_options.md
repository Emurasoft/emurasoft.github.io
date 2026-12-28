# FuzzyOptions プロパティ (Editor オブジェクト)

[FuzzyOptions オブジェクト](../fuzzy_options/index) を返します。

### \[JavaScript\]

```javascript
fo = editor.FuzzyOptions;
```

### \[VBScript\]

```vbscript
Set fo = editor.FuzzyOptions
```

## 例

### \[JavaScript\]

次の例では、EmEditor のあいまい一致のオプションを、異なる文字を 1 文字だけ許容するように変更し、「aple」を検索します。

```javascript
fz = editor.FuzzyOptions;
fz.MaxEditDistance = 1;
fz.Save();
document.selection.StartOfDocument();
document.selection.Find( "aple", eeFindNext, eeExFindFuzzy );
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。
