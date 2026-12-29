# QuoteMarks プロパティ (DisplayProp オブジェクト)

メールの > のように、引用行の先頭にある文字を指定します。構成のプロパティの [\[表示\] ページ](../../dlg/properties/display/index) の \[引用マーク\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
s = object.QuoteMarks;
object.QuoteMarks = s;
```

### \[VBScript\]

```vbscript
s = object.QuoteMarks
object.QuoteMarks = s
```

## 解説

文字列は 39 文字まで指定できます。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Display.QuoteMarks = ">|";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
