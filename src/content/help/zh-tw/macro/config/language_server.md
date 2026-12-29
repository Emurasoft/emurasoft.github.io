# LanguageServer 屬性 (Config 物件)

檢索 [LanguageServerProp 物件](../language_server_prop/index)。

### \[JavaScript\]

```javascript
obj = object.LanguageServer;
```

### \[VBScript\]

```vbscript
Set obj = object.LanguageServer
```

## 範例

### \[JavaScript\]

以下範例會關閉語言伺服器。

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = false;
cfg.Save();
```

## 版本

支援 EmEditor Professional 版 23.0 或之後的版本。
