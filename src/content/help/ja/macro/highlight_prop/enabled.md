# Enabled プロパティ (HighlightProp オブジェクト)

[`List`](list) プロパティの単語を強調表示するかどうかを指定します。構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の
\[強調文字列を有効にする\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
