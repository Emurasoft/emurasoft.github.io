# EndOfStatement プロパティ (IndentProp オブジェクト)

ステートメントを終了する文字を指定します。[\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[ステートメント終了\] テキスト ボックスに相当します。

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

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Indent.EndOfStatement = ";";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
