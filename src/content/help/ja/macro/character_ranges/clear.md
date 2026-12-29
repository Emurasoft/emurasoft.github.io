# Clear メソッド (CharacterRanges コレクション)

コレクションのすべてのアイテムを削除します。

### \[JavaScript\]

```javascript
list.Clear();
```

### \[VBScript\]

```vbscript
list.Clear
```

## 例

### \[JavaScript\]

次の例では、すべてのアイテムを削除し、1 つだけ追加します。

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.Clear();
ranges.AddString( "&", "and" );
fz.CharacterRanges = ranges;
fz.Save();
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。
