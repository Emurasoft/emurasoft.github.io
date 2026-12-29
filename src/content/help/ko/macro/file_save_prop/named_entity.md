# NamedEntity 속성 (FileSaveProp 개체)

인코딩에 없는 문자를 \&copy;와 같은 HTML 이름으로 저장할지 여부를 지정합니다. [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **명명된 엔터티 참조 사용** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.NamedEntity;
object.NamedEntity = b;
```

### \[VBScript\]

```vbscript
b = object.NamedEntity
object.NamedEntity = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileSave.NamedEntity = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
