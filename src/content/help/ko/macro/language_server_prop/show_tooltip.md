# ShowTooltip 속성 (LanguageServerProp 개체)

마우스 포인터가 단어 위에 있을 때 언어 서버의 도구 설명을 표시할지 여부를 지정합니다. 구성 속성의 [**언어 서버** 페이지](../../dlg/properties/language_server/index)에 있는 **호버 도구 설명 표시** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.ShowTooltip;
object.ShowTooltip = b;
```

### \[VBScript\]

```vbscript
b = object.ShowTooltip
object.ShowTooltip = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.LanguageServer.ShowTooltip = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 23.0 이상에서 지원됩니다.
