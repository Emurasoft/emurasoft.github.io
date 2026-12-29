# AutoCompleteBrackets プロパティ (HighlightProp オブジェクト)

始まりの括弧または引用符を入力した時に、終わりの括弧または引用符を挿入するかどうかを指定します。構成のプロパティの [\[強調(2)\] タブ](../../dlg/properties/highlight2/index) の \[括弧/引用符の自動補完\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.AutoCompleteBrackets;
object.AutoCompleteBrackets = b;
```

### \[VBScript\]

```vbscript
b = object.AutoCompleteBrackets
object.AutoCompleteBrackets = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.AutoCompleteBrackets = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
