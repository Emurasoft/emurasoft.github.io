# LanguageServer 属性 (Config 对象)

检索 [LanguageServerProp 对象](../language_server_prop/index)。

### \[JavaScript\]

```javascript
obj = object.LanguageServer;
```

### \[VBScript\]

```vbscript
Set obj = object.LanguageServer
```

## 示例

### \[JavaScript\]

下面的示例关闭语言服务器。

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = false;
cfg.Save();
```

## 版本

支持 EmEditor Professional 版 23.0 或之后的版本。
