# Enabled 속성 (LanguageServerProp 개체)

언어 서버를 사용할지 여부를 지정합니다. 구성 속성의 [**언어 서버** 페이지](../../dlg/properties/language_server/index)에 있는 **언어 서버 프로토콜 활성** 체크 박스에 해당합니다.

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

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 23.0 이상에서 지원됩니다.
