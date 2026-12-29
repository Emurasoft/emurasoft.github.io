# KanaURL プロパティ (LinkProp オブジェクト)

Web アドレスとメール アドレスに、半角カタカナなど、ASCII 以外の半角文字を含めることができるかどうかを指定します。構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の \[URIとメール アドレスに半角Unicode文字を含めることができる\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.KanaURL;
object.KanaURL = b;
```

### \[VBScript\]

```vbscript
b = object.KanaURL
object.KanaURL = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Link.KanaURL = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
