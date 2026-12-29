# FuzzyOptions オブジェクト

このオブジェクトには、あいまい一致のオプションが含まれています。取得するには、[`editor.FuzzyOptions`](../editor/fuzzy_options) を使用します。オプションを変更した後は、[`Save` メソッド](save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`CharacterRanges`](character_ranges) | [CharacterRanges コレクション](../character_ranges/index) を設定または取得します。 |
| [`Flags`](flags) | あいまい一致のオプションを設定または取得します。 |
| [`MaxEditDistance`](max_edit_distance) | 一致する文字列に許容する、異なる文字の最大数を、1 から 5 の範囲で設定または取得します。 |
| [`Percent`](percent) | 一致とみなすために必要な類似性を、50 から 100 までのパーセントで設定または取得します。 |

## メソッド

| メソッド | 説明 |
| --- | --- |
| [`Load`](load) | あいまい一致のオプションをアプリのデータ フォルダーからロードします。 |
| [`Reset`](reset) | あいまい一致のオプションを既定値にリセットします。 |
| [`Save`](save) | あいまい一致のオプションをアプリのデータ フォルダーに保存します。 |

## 例

### \[JavaScript\]

次の例では、EmEditor が使用するあいまい一致のオプションを表示します。

```javascript
fz = editor.FuzzyOptions;
alert( fz.MaxEditDistance + ", " + fz.Percent + "%" );
```

## バージョン

EmEditor Professional Version 22.0 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
character_ranges
flags
load
max_edit_distance
percent
reset
save
```
