# PromptInconsistentReturns 속성 (FileProp 개체)

파일에 서로 다른 개행 문자가 섞여 있으면 메시지를 표시할지 여부를 지정합니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **일관되지 않은 개행 문자 확인** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.PromptInconsistentReturns;
object.PromptInconsistentReturns = b;
```

### \[VBScript\]

```vbscript
b = object.PromptInconsistentReturns
object.PromptInconsistentReturns = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.File.PromptInconsistentReturns = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
