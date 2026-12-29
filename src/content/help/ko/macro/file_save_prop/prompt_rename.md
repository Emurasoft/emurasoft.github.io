# PromptRename 속성 (FileSaveProp 개체)

파일의 이름을 변경할 때 이전 파일을 삭제하기 전에 메시지를 표시할지 여부를 지정합니다. [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **이름을 바꿀 때 이전 파일을 삭제하기 전에 확인** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.PromptRename;
object.PromptRename = b;
```

### \[VBScript\]

```vbscript
b = object.PromptRename
object.PromptRename = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileSave.PromptRename = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 13 이상에서 지원됩니다.
