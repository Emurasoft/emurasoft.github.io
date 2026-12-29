# CommentEnd プロパティ (HighlightProp オブジェクト)

1 行または複数行のコメントを終了する文字列を指定します。構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[コメント\] グループ \- \[終了\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
str = object.CommentEnd;
object.CommentEnd = str;
```

### \[VBScript\]

```vbscript
str = object.CommentEnd
object.CommentEnd = str
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.CommentEnd = "*/";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
