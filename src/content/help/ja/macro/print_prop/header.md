# Header プロパティ (PrintProp オブジェクト)

印刷する各ページの上部に入れる文字列を指定します。構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の
\[ヘッダー\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
s = object.Header;
object.Header = s;
```

### \[VBScript\]

```vbscript
s = object.Header
object.Header = s
```

## 解説

文字列は 115 文字まで指定できます。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Print.Header = "&n&r&d";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
