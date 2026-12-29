# RightAll プロパティ (HighlightItem オブジェクト)

単語からウィンドウの右端までを強調表示するかどうかを指定します。構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の \[行の右全部を強調\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = item.RightAll;
item.RightAll = b;
```

### \[VBScript\]

```vbscript
b = item.RightAll
item.RightAll = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成で、最初の強調表示する単語のこの設定を変更します。

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).RightAll = true;
	cfg.Save();
}
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
