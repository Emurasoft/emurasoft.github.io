# HighlightCharRef プロパティ (HighlightProp オブジェクト)

\&copy; などの HTML の文字参照を、アクティブな文字列として扱うかどうかを指定します。構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の \[アクティブな文字列\] リスト ボックスの \[HTML文字参照\] 項目に相当します。このプロパティは、Universal Character Names (UCN) には影響しません。

### \[JavaScript\]

```javascript
b = object.HighlightCharRef;
object.HighlightCharRef = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightCharRef
object.HighlightCharRef = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.HighlightCharRef = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 11.00 以上で利用できます。
