# NameUntitled 속성 (FileSaveProp 개체)

제목 없는 문서의 첫 번째 줄을 파일 이름으로 사용할지 여부를 지정합니다. [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **제목 없음 문서 자동 이름 지정** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.NameUntitled;
object.NameUntitled = b;
```

### \[VBScript\]

```vbscript
b = object.NameUntitled
object.NameUntitled = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileSave.NameUntitled = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
