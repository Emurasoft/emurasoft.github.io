# QuoteSingle プロパティ (HighlightProp オブジェクト)

1 重引用符で囲まれた文字列を強調表示するかどうかを指定します。構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[引用符に囲まれた文字列\] グループ \- \[1重引用符\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.QuoteSingle;
object.QuoteSingle = b;
```

### \[VBScript\]

```vbscript
b = object.QuoteSingle
object.QuoteSingle = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.QuoteSingle = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
