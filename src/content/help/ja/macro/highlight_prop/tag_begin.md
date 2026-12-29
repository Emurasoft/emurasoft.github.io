# TagBegin プロパティ (HighlightProp オブジェクト)

タグを開始する文字を指定します。構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の
\[タグ開始\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
str = object.TagBegin;
object.TagBegin = str;
```

### \[VBScript\]

```vbscript
str = object.TagBegin
object.TagBegin = str
```

## 解説

文字列の最初の 1 文字だけが使用されます。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.TagBegin = "<";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
