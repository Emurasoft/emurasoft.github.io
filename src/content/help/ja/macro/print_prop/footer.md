# Footer プロパティ (PrintProp オブジェクト)

印刷する各ページの下部に入れる文字列を指定します。構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の
\[フッター\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
s = object.Footer;
object.Footer = s;
```

### \[VBScript\]

```vbscript
s = object.Footer
object.Footer = s
```

## 解説

文字列は 115 文字まで指定できます。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Print.Footer = "&cPage &p of &a";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
