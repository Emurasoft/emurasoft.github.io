# ShowCompletionList 속성 (LanguageServerProp 개체)

입력하는 동안 언어 서버가 제안하는 목록을 표시할지 여부를 지정합니다. 구성 속성의 [**언어 서버** 페이지](../../dlg/properties/language_server/index)에 있는 **완성 목록 표시** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.ShowCompletionList;
object.ShowCompletionList = b;
```

### \[VBScript\]

```vbscript
b = object.ShowCompletionList
object.ShowCompletionList = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.LanguageServer.ShowCompletionList = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 23.1 이상에서 지원됩니다.
