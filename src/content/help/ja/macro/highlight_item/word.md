# Word プロパティ (HighlightItem オブジェクト)

独立した単語の場合にだけ、強調表示するかどうかを指定します。構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の
\[単語のみ\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = item.Word;
item.Word = b;
```

### \[VBScript\]

```vbscript
b = item.Word
item.Word = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成で、最初の強調表示する単語のこの設定を変更します。

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).Word = true;
	cfg.Save();
}
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
