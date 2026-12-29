# SpecialSyntax プロパティ (HighlightProp オブジェクト)

HTML や Markdown などの特別な構文を指定します。構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[特別な構文\] ドロップダウン リスト ボックスに相当します。

### \[JavaScript\]

```javascript
n = object.SpecialSyntax;
object.SpecialSyntax = n;
```

### \[VBScript\]

```vbscript
n = object.SpecialSyntax
object.SpecialSyntax = n
```

## 解説

値は次のいずれかです。この範囲外の値を指定するとエラーが発生します。

|     |     |
| --- | --- |
| 0 | (なし) |
| 1 | HTML |
| 2 | HTML-埋め込み |
| 3 | Markdown |

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.SpecialSyntax = 0;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
