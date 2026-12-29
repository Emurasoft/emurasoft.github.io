# QuoteContinue プロパティ (HighlightProp オブジェクト)

引用符で囲まれた文字列が、次の行に続くことができるかどうかを指定します。構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[引用符に囲まれた文字列\] グループ \- \[次の行へ続く\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.QuoteContinue;
object.QuoteContinue = b;
```

### \[VBScript\]

```vbscript
b = object.QuoteContinue
object.QuoteContinue = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.QuoteContinue = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
