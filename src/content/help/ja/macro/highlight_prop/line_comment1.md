# LineComment1 プロパティ (HighlightProp オブジェクト)

行末までのコメントを開始する、1 番目の文字列を指定します。構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[コメント\] グループ \- \[行コメント (1)\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
str = object.LineComment1;
object.LineComment1 = str;
```

### \[VBScript\]

```vbscript
str = object.LineComment1
object.LineComment1 = str
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.LineComment1 = "//";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
