# AddCharacterRange メソッド (CharacterRanges コレクション)

あいまい一致で別の文字列とみなす文字の範囲を追加します。

### \[JavaScript\]

```javascript
list.AddCharacterRange( nMin, nMax, sProperties, sTreatAs );
```

### \[VBScript\]

```vbscript
list.AddCharacterRange nMin, nMax, sProperties, sTreatAs
```

## パラメーター

`nMin`

範囲の最小の文字を指定します。値は 0 ～ 0x10FFFF、または `sProperties` だけを使用する場合は -1 にする必要があります。`nMin` が `nMax` より大きい場合は、エラーが発生します。

`nMax`

範囲の最大の文字を指定します。値は 0 ～ 0x10FFFF、または `sProperties` だけを使用する場合は -1 にする必要があります。

`sProperties`

Unicode 用字、Unicode 一般カテゴリを表現する文字列を指定します。

`sTreatAs`

指定した範囲を置き換える文字列を指定します。空の文字列を指定すると、指定した範囲は無視されます。

## 例

### \[JavaScript\]

次の例では、あいまい一致で U+2010 から U+2015 までのハイフンとダッシュを無視するように設定します。

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.AddCharacterRange( 0x2010, 0x2015, "", "" );
fz.CharacterRanges = ranges;
fz.Save();
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。
