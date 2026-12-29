# Enabled プロパティ (LanguageServerProp オブジェクト)

言語サーバーを使用するかどうかを指定します。構成のプロパティの [\[言語サーバー\] ページ](../../dlg/properties/language_server/index) の \[言語サーバー プロトコルを有効にする\] チェック ボックスに相当します。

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
cfg.LanguageServer.Enabled = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 23.0 以上で利用できます。
