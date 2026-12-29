# PromptInvalid 속성 (FileProp 개체)

파일에 인코딩에서 유효하지 않은 문자가 있으면 메시지를 표시할지 여부를 지정합니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **잘못된 문자가 있으면 확인** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.PromptInvalid;
object.PromptInvalid = b;
```

### \[VBScript\]

```vbscript
b = object.PromptInvalid
object.PromptInvalid = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.File.PromptInvalid = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
