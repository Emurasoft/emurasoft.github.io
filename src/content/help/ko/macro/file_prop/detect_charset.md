# DetectCharset 속성 (FileProp 개체)

HTML의 charset= 또는 XML의 encoding=과 같이 파일에 쓰여 있는 인코딩을 사용할지 여부를 지정합니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **HTML/XML 문자 집합 감지** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.DetectCharset;
object.DetectCharset = b;
```

### \[VBScript\]

```vbscript
b = object.DetectCharset
object.DetectCharset = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.File.DetectCharset = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
