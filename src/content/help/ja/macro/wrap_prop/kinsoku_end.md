# KinsokuEnd プロパティ (WrapProp オブジェクト)

折り返す行の行末に置くことができない文字を指定します。構成のプロパティの [\[禁則文字\] ページ](../../dlg/properties/wrap/index) の
\[行末禁則文字\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
str = object.KinsokuEnd;
object.KinsokuEnd = str;
```

### \[VBScript\]

```vbscript
str = object.KinsokuEnd
object.KinsokuEnd = str
```

## 解説

文字列は 127 文字まで指定できます。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Wrap.KinsokuEnd = "([{";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
