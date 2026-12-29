# CharacterRanges プロパティ (FuzzyOptions オブジェクト)

[CharacterRanges コレクション](../character_ranges/index) を設定または取得します。

### \[JavaScript\]

```javascript
ranges = obj.CharacterRanges;
obj.CharacterRanges = ranges;
```

### \[VBScript\]

```vbscript
Set ranges = obj.CharacterRanges
obj.CharacterRanges = ranges
```

## 注意

設定する値は [CharacterRanges コレクション](../character_ranges/index) である必要があります。そうでない場合、エラーが発生します。

このプロパティは、コレクションのコピーを返します。コレクションを変更した後は、このプロパティにもう一度代入し、[`Save` メソッド](save)を呼び出してください。

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。
