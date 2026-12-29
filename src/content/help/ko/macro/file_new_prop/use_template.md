# UseTemplate 속성 (FileNewProp 개체)

새 파일을 서식 파일의 텍스트로 시작할지 여부를 지정합니다. [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **서식 파일 사용** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.UseTemplate;
object.UseTemplate = b;
```

### \[VBScript\]

```vbscript
b = object.UseTemplate
object.UseTemplate = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileNew.UseTemplate = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
