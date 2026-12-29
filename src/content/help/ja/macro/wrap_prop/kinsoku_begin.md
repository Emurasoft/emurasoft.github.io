# KinsokuBegin プロパティ (WrapProp オブジェクト)

折り返した行の行頭に置くことができない文字を指定します。構成のプロパティの [\[禁則文字\] ページ](../../dlg/properties/wrap/index) の
\[行頭禁則文字\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
str = object.KinsokuBegin;
object.KinsokuBegin = str;
```

### \[VBScript\]

```vbscript
str = object.KinsokuBegin
object.KinsokuBegin = str
```

## 解説

文字列は 127 文字まで指定できます。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Wrap.KinsokuBegin = "!?%)]},.:;";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
