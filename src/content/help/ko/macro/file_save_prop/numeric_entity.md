# NumericEntity 속성 (FileSaveProp 개체)

인코딩에 없는 문자를 \&\#10070;과 같은 번호로 저장할지 여부를 지정합니다. [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **유니코드를 HTML/XML 문자 참조로 저장** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.NumericEntity;
object.NumericEntity = b;
```

### \[VBScript\]

```vbscript
b = object.NumericEntity
object.NumericEntity = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileSave.NumericEntity = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
