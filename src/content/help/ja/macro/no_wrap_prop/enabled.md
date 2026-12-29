# Enabled プロパティ (NoWrapProp オブジェクト)

[`List`](list) プロパティの単語を、行末で分割しないようにするかどうかを指定します。構成のプロパティの [\[分割禁止単語\] ページ](../../dlg/properties/no_wrap/index) の
\[分割禁止単語の処理を有効にする\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
