# HighlightMatchingTag プロパティ (HighlightProp オブジェクト)

カーソルが XML または XHTML 文書のタグの中にある時に、対応するタグを強調表示するかどうかを指定します。構成のプロパティの [\[強調(2)\] タブ](../../dlg/properties/highlight2/index) の \[対応するタグを強調する\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.HighlightMatchingTag;
object.HighlightMatchingTag = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightMatchingTag
object.HighlightMatchingTag = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.HighlightMatchingTag = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 13.0.3 以上で利用できます。
