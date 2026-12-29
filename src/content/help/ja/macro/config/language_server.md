# LanguageServer プロパティ (Config オブジェクト)

[LanguageServerProp オブジェクト](../language_server_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.LanguageServer;
```

### \[VBScript\]

```vbscript
Set obj = object.LanguageServer
```

## 例

### \[JavaScript\]

次の例では、言語サーバーをオフにします。

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 23.0 以上で利用できます。
