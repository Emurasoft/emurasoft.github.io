# Case プロパティ (HighlightItem オブジェクト)

大文字と小文字が一致する場合にだけ、単語を強調表示するかどうかを指定します。構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の
\[大文字と小文字を区別する\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = item.Case;
item.Case = b;
```

### \[VBScript\]

```vbscript
b = item.Case
item.Case = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成で、最初の強調表示する単語のこの設定を変更します。

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).Case = true;
	cfg.Save();
}
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
