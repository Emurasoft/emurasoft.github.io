# AddString メソッド (CharacterRanges コレクション)

あいまい一致で別の文字列とみなす文字列を追加します。

### \[JavaScript\]

```javascript
list.AddString( sFind, sTreatAs );
```

### \[VBScript\]

```vbscript
list.AddString sFind, sTreatAs
```

## パラメーター

`sFind`

検索する文字列を指定します。この文字列を空にすることはできません。

`sTreatAs`

検索する文字列を置き換える文字列を指定します。空の文字列を指定すると、検索する文字列は無視されます。

## 例

### \[JavaScript\]

次の例では、あいまい一致で「&」と「and」を同じ文字列とみなすように設定します。

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.AddString( "&", "and" );
fz.CharacterRanges = ranges;
fz.Save();
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。
