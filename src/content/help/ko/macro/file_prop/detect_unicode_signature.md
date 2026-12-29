# DetectUnicodeSignature 속성 (FileProp 개체)

파일의 유니코드 서명(BOM)을 사용하여 인코딩을 선택할지 여부를 지정합니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **유니코드 서명 감지 (BOM)** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.DetectUnicodeSignature;
object.DetectUnicodeSignature = b;
```

### \[VBScript\]

```vbscript
b = object.DetectUnicodeSignature
object.DetectUnicodeSignature = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.File.DetectUnicodeSignature = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
