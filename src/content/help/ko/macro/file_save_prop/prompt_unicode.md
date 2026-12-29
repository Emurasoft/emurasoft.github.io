# PromptUnicode 속성 (FileSaveProp 개체)

문서에 인코딩에 없는 문자가 있으면 메시지를 표시할지 여부를 지정합니다. [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **유니코드를 ANSI로 저장할 때 확인** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.PromptUnicode;
object.PromptUnicode = b;
```

### \[VBScript\]

```vbscript
b = object.PromptUnicode
object.PromptUnicode = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileSave.PromptUnicode = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
