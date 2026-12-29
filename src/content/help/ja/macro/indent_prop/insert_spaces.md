# InsertSpaces プロパティ (IndentProp オブジェクト)

Tab キーを押した時に、タブの代わりに空白を挿入するかどうかを指定します。[\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[タブの代わりに空白を挿入\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.InsertSpaces;
object.InsertSpaces = b;
```

### \[VBScript\]

```vbscript
b = object.InsertSpaces
object.InsertSpaces = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
