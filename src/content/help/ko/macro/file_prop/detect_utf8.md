# DetectUTF8 속성 (FileProp 개체)

파일이 UTF-8인지 확인할지 여부를 지정합니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **UTF-8 감지** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.DetectUTF8;
object.DetectUTF8 = b;
```

### \[VBScript\]

```vbscript
b = object.DetectUTF8
object.DetectUTF8 = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
