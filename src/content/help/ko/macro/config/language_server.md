# LanguageServer 속성 (Config 개체)

[LanguageServerProp 개체](../language_server_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.LanguageServer;
```

### \[VBScript\]

```vbscript
Set obj = object.LanguageServer
```

## 예시

### \[JavaScript\]

다음 예시는 언어 서버를 끕니다.

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 23.0 이상에서 지원됩니다.
