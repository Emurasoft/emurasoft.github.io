# EndOfStatement プロパティ (IndentProp オブジェクト)

[\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[ステートメント終了\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
s = object.EndOfStatement;
object.EndOfStatement = s;
```

### \[VBScript\]

```vbscript
s = object.EndOfStatement
object.EndOfStatement = s
```

## 解説

値は [RegExp](reg_exp) プロパティによって異なります。RegExp が `false` の場合、文字列の最初の 1 文字だけが使用されます。RegExp が `true` の場合、文字列全体が正規表現として使用されます (最大 511 文字)。このプロパティを設定する前に、RegExp プロパティを設定してください。

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
