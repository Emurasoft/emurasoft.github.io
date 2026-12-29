# HighlightMatchingBrackets プロパティ (HighlightProp オブジェクト)

カーソルが括弧の位置にある時に、対応する括弧を強調表示するかどうかを指定します。構成のプロパティの [\[強調(2)\] タブ](../../dlg/properties/highlight2/index) の \[対応する括弧を強調する\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.HighlightMatchingBrackets;
object.HighlightMatchingBrackets = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightMatchingBrackets
object.HighlightMatchingBrackets = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.HighlightMatchingBrackets = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
