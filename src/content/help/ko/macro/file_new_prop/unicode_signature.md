# UnicodeSignature 속성 (FileNewProp 개체)

UTF-8 또는 UTF-16으로 된 새 파일에 유니코드 서명(BOM)을 추가할지 여부를 지정합니다. [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **유니코드 서명(BOM) 추가** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.UnicodeSignature;
object.UnicodeSignature = b;
```

### \[VBScript\]

```vbscript
b = object.UnicodeSignature
object.UnicodeSignature = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
